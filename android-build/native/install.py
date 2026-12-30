"""Adds the app's native Android parts (widget, widget bridge, reminder icon, timer alarm sound and permissions, the Google sign-in return link) to the Capacitor project.
Run from the repo root after `npx cap add android`."""
import math, pathlib, shutil, struct, sys, wave
src = pathlib.Path('android-build/native')
app = pathlib.Path('android/app/src/main')
pkg = app / 'java/app/lifequestlog'
assert pkg.is_dir(), 'Capacitor project missing'
for f in src.glob('*.java'):
    shutil.copy(f, pkg / f.name)
for f in (src / 'res').rglob('*.xml'):
    dest = app / 'res' / f.relative_to(src / 'res')
    dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy(f, dest)
# timer alarm sound (res/raw/ql_alarm.wav), made here from sine tones: three rising beeps, a pause, for about 8 seconds
raw = app / 'res/raw'
raw.mkdir(parents=True, exist_ok=True)
R = 22050
pcm = bytearray()
def tone(f, ms):
    n = int(R * ms / 1000)
    for i in range(n):
        env = min(1.0, i / 220, (n - i) / 220)
        s = math.sin(2 * math.pi * f * i / R) + 0.35 * math.sin(4 * math.pi * f * i / R) + 0.15 * math.sin(6 * math.pi * f * i / R)
        pcm.extend(struct.pack('<h', int(s / 1.5 * 30000 * env)))
def gap(ms):
    pcm.extend(b'\0\0' * int(R * ms / 1000))
for _ in range(6):
    for f in (1047, 1319, 1568):
        tone(f, 150); gap(60)
    gap(650)
with wave.open(str(raw / 'ql_alarm.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes(bytes(pcm))
m = app / 'AndroidManifest.xml'
t = m.read_text()
receiver = '''        <receiver android:name=".QuestWidget" android:exported="false" android:label="Herobit">
            <intent-filter><action android:name="android.appwidget.action.APPWIDGET_UPDATE" /></intent-filter>
            <meta-data android:name="android.appwidget.provider" android:resource="@xml/quest_widget_info" />
        </receiver>
        <receiver android:name=".RestTimer" android:exported="false" />
        <service android:name=".RestTimerService" android:exported="false" android:foregroundServiceType="mediaPlayback" />
    </application>'''
assert t.count('</application>') == 1
t = t.replace('</application>', receiver)
t = t.replace('<activity', '<activity android:screenOrientation="portrait"', 1)
# Google Calendar sign-in comes back from the system browser through app.lifequestlog://auth-callback (app-gcal.js).
# The activity is singleTask (Capacitor's default), so the link reaches the running app and @capacitor/app reports it.
assert t.count('</activity>') == 1 and 'android:launchMode="singleTask"' in t
t = t.replace('</activity>', '''    <intent-filter>
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <category android:name="android.intent.category.BROWSABLE" />
                <data android:scheme="app.lifequestlog" android:host="auth-callback" />
            </intent-filter>
        </activity>''')
# exact timer alarms: Android 12 asks for SCHEDULE_EXACT_ALARM (on by default there), 13+ grants USE_EXACT_ALARM to timer apps.
# POST_NOTIFICATIONS comes with the local-notifications plugin.
# The two beeps of the rest timer (RestTimer.java) need a short foreground service when the app is not in front; Android never asks the player about it.
assert t.count('</manifest>') == 1
t = t.replace('</manifest>', '''    <uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" android:maxSdkVersion="32" />
    <uses-permission android:name="android.permission.USE_EXACT_ALARM" />
    <uses-permission android:name="android.permission.VIBRATE" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE_MEDIA_PLAYBACK" />
</manifest>''')
m.write_text(t)
print('native parts installed:', sorted(p.name for p in pkg.glob('*.java')))

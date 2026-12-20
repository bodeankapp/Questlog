"""Adds the app's native Android parts (widget, widget bridge, reminder icon) to the Capacitor project.
Run from the repo root after `npx cap add android`."""
import pathlib, shutil, sys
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
m = app / 'AndroidManifest.xml'
t = m.read_text()
receiver = '''        <receiver android:name=".QuestWidget" android:exported="false" android:label="Life Questlog">
            <intent-filter><action android:name="android.appwidget.action.APPWIDGET_UPDATE" /></intent-filter>
            <meta-data android:name="android.appwidget.provider" android:resource="@xml/quest_widget_info" />
        </receiver>
    </application>'''
assert t.count('</application>') == 1
t = t.replace('</application>', receiver)
t = t.replace('<activity', '<activity android:screenOrientation="portrait"', 1)
m.write_text(t)
print('native parts installed:', sorted(p.name for p in pkg.glob('*.java')))

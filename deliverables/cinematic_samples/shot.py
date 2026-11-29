from playwright.sync_api import sync_playwright
import os
d=os.path.abspath('.')
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1920,'height':1080})
    names={'1':'Style1_Temple_Mural','2':'Style4_Cosmic_Epic','3':'Style5_Silhouette_Epic'}
    for s,n in names.items():
        pg.goto('file://%s/frames.html?s=%s'%(d,s));pg.wait_for_timeout(1200)
        pg.locator('#c').screenshot(path='EP03_Sample_%s.png'%n)
    b.close()

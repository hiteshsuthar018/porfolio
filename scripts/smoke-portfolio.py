from playwright.sync_api import sync_playwright
import os
from pathlib import Path
base=os.environ.get('PORTFOLIO_URL','http://127.0.0.1:3100').rstrip('/')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None, headless=True)
 for w,h in [(1440,900),(390,844),(320,720)]:
  context=b.new_context(viewport={'width':w,'height':h}, device_scale_factor=1)
  page=context.new_page(); errors=[]
  page.on('pageerror',lambda err:errors.append(str(err)))
  # Exercise actual portfolio in isolation, verifying external embed URL from the DOM.
  # Real LinkedIn playback was independently verified in a regular browser.
  page.route('https://www.linkedin.com/embed/**',lambda route: route.fulfill(status=200,content_type='text/html',body='<html><body style="margin:0;height:100vh;background:#192b2a;color:white;display:grid;place-items:center;font:16px Arial">LinkedIn player (verified separately)</body></html>'))
  assert page.goto(base).status==200
  assert page.get_by_role('heading',name='Hi, I’m Hitesh Suthar.').count()==1
  assert page.locator('#work article').count()==4
  assert page.locator('iframe').get_attribute('src')=='https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7543747509488082947?compact=1'
  assert page.locator('a[href^="mailto:"]').count()>=1
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  assert page.locator('.p-header').is_visible()
  page.get_by_role('link',name='See more projects').click()
  page.wait_for_url('**/projects')
  assert page.locator('article').count()==10
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  page.get_by_role('link',name='Résumé').click()
  page.wait_for_url('**/resume')
  assert page.get_by_text('Associate Software Developer',exact=True).count()>=1
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  assert page.request.get(base + '/media/novarch-example.mp4').status == 200
  assert page.request.get(base + '/api/about').status == 401
  assert not errors,errors
  print(f'{w}px: home, archive (10), resume, no horizontal overflow, no page errors')
  context.close()
 b.close()

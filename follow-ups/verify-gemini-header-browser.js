async(page)=>{ const cssRoute=r=>r.continue(); await page.route("**/popover.css",cssRoute); try {
 const results=[];
 for(const [style,os,label] of [["classic","macos","classic"],["native","macos","macos"],["native","windows","windows"]]){
  for(const theme of ["light","dark"]){
   await page.setViewportSize({width:420,height:560});await page.goto("http://127.0.0.1:43119/after/");
   await page.evaluate(v=>{localStorage.clear();localStorage.setItem("aiub.tray.layout.v1",JSON.stringify(v));},{popoverStyle:style,theme,language:"en",seeded:true,hintDismissed:true,showAs:"used",stars:{"antigravity@one":["metric:Weekly"],"antigravity@two":["metric:Session"]}});
   await page.reload();await page.waitForFunction(()=>typeof window.__AIUB_APPLY__==="function");await page.evaluate("// Fictitious popover payload for screenshots of the built bundle (windows/popover/dist).\n// Load the page, set localStorage[\"aiub.tray.layout.v1\"] = '{\"popoverStyle\":\"native\"}' (or\n// \"classic\") and reload, then evaluate this file's body and call\n// window.__AIUB_APPLY__(JSON.stringify(window.__aiubFixture(\"macos\" | \"windows\"))).\n// Times are milliseconds. No real account data.\nwindow.__aiubFixture = (os) => {\n  const now = Date.now();\n  const at = (hours) => new Date(now + hours * 3600e3).toISOString();\n  return {\n    version: \"1.46.0\",\n    generated_at: now,\n    next_refresh_at: now + 240e3,\n    os,\n    startup_enabled: true,\n    entries: [\n      {\n        id: \"anthropic\", display_name: \"Claude\", plan: \"Max 5x\", status: \"ready\", error: null, stale: false,\n        sections: [\n          { type: \"metric\", label: \"Session\", percent: 42, value: \"42%\", detail: \"Resets in 3h 10m\", severity: \"low\", reset_at: at(3.2) },\n          { type: \"metric\", label: \"Weekly\", percent: 19, value: \"19%\", detail: \"Resets in 4d 17h\", severity: \"low\", reset_at: at(113) },\n          { type: \"text\", label: \"Credits\", value: \"62,500\" },\n        ],\n      },\n      {\n        id: \"openai\", display_name: \"Codex\", plan: \"Plus\", status: \"ready\", error: null, stale: false,\n        sections: [\n          { type: \"metric\", label: \"5h\", percent: 30, value: \"30%\", detail: \"Resets in 2h\", severity: \"low\", reset_at: at(2) },\n          { type: \"metric\", label: \"Weekly\", percent: 55, value: \"55%\", detail: \"Resets in 2d\", severity: \"medium\", reset_at: at(48) },\n        ],\n      },\n    ],\n    providers: [\n      { id: \"anthropic\", name: \"Claude\", kind: \"oauth\", enabled: true, configured: true, env: \"\", sign_in: \"Run claude to sign in\", action: \"terminal\", add_accounts: [\"code\", \"desktop\"] },\n      { id: \"openai\", name: \"Codex\", kind: \"oauth\", enabled: true, configured: true, env: \"\", sign_in: \"Run codex login\", action: \"device\", add_accounts: [\"codex\"], sign_in_account: \"ChatGPT\", sign_in_issuer: \"OpenAI\" },\n      { id: \"zai\", name: \"Z.AI\", kind: \"key\", enabled: true, configured: false, env: \"ZAI_API_KEY\", sign_in: \"Add an API key\", action: \"settings\", key_label: \"API key\", key_note: \"\", add_accounts: [] },\n      { id: \"gemini\", name: \"Gemini\", kind: \"oauth\", enabled: false, configured: false, env: \"\", sign_in: \"\", action: \"\", add_accounts: [] },\n    ],\n  };\n};\n");
   await page.evaluate(os=>{
    const b=window.__aiubFixture(os),e=b.entries[0];e.id="antigravity@one";e.display_name="Antigravity · a***@example.com";e.plan="Google AI Pro";e.sections=e.sections.slice(0,2);
    window.__headerPayload={...b,version:"1.49.0",primary:e.id,entries:[e],providers:[{...b.providers[0],id:"antigravity",name:"Antigravity"}],menu_bar_look:"icon"};
    window.__commands=[];window.ipc={postMessage:s=>window.__commands.push(JSON.parse(s))};window.__AIUB_APPLY__(JSON.stringify(window.__headerPayload));
   },os);
   let header=page.locator('section[data-card-id="antigravity@one"] > header');await header.waitFor();await page.waitForTimeout(250);
   const title=await header.innerText();if(!title.includes("Antigravity")||title.includes("@"))throw Error("single account header contains an identifier");
   const accessible=await header.evaluate(e=>Array.from(e.querySelectorAll('[title],[aria-label],svg title')).map(x=>x.getAttribute("title")||x.getAttribute("aria-label")||x.textContent).join(" "));
   if(accessible.includes("@"))throw Error("header accessible name contains account email");
   if(await page.getByRole("tablist",{name:"Accounts",exact:true}).count())throw Error("single account must not draw tabs");
   const actualStyle=await page.evaluate(()=>JSON.parse(localStorage.getItem("aiub.tray.layout.v1")).popoverStyle);if(actualStyle!==style)throw Error("wrong style");
   if(style==="native"&&await page.locator(".native-panel").getAttribute("data-os")!==os)throw Error("wrong native OS");
   await page.screenshot({path:"/private/tmp/ai-usagebar-gemini-header-review/after-header-"+label+"-"+theme+".png"});
   const widths=[];
   for(const width of [320,420]){await page.setViewportSize({width,height:560});await page.waitForTimeout(80);if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth))throw Error("overflow at "+width);widths.push(width);}
   await page.evaluate(()=>{
    const p=window.__headerPayload,e=JSON.parse(JSON.stringify(p.entries[0]));e.id="antigravity@two";e.display_name="Antigravity · b***@example.com";e.sections[0].percent=64;e.sections[0].value="64%";window.__AIUB_APPLY__(JSON.stringify({...p,entries:[...p.entries,e]}));
   });
   const tabs=page.getByRole("tablist",{name:"Accounts",exact:true});await tabs.waitFor();
   const stars=await page.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem("aiub.tray.layout.v1")).stars));
   await tabs.getByRole("tab",{name:"a***@example.com",exact:true}).focus();await page.keyboard.press("ArrowRight");
   const selected=page.getByRole("tab",{name:"b***@example.com",exact:true});
   await page.waitForFunction(()=>document.querySelector('[role="tablist"][aria-label="Accounts"] [aria-selected="true"]')?.textContent.includes("b***"));
   await page.locator('section[data-card-id="antigravity@two"] > header').waitFor();
   const focus=await selected.evaluate(e=>{const s=getComputedStyle(e);return {visible:e.matches(":focus-visible")&&(s.outlineStyle==="solid"&&parseFloat(s.outlineWidth)>=2),outline:s.outline,shadow:s.boxShadow};});
   if(!focus.visible)throw Error("keyboard focus failed");
   const changedStars=await page.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem("aiub.tray.layout.v1")).stars));if(stars!==changedStars)throw Error("stars changed");
   if((await page.locator('section[data-card-id="antigravity@two"] > header').innerText()).includes("@"))throw Error("multi account header leaked label");
   if(!(await page.locator('section[data-card-id="antigravity@two"]').innerText()).includes("64% used"))throw Error("selected account data did not change");
   await page.screenshot({path:"/private/tmp/ai-usagebar-gemini-header-review/accounts-"+label+"-"+theme+".png"});
   await page.setViewportSize({width:320,height:560});await page.waitForTimeout(80);if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth))throw Error("multi account overflow");
   results.push({style:label,theme,title,identifierInAccessibleName:false,accountSwitch:true,focus,starsPreserved:true,widths});
  }
 }
 return results;
} finally { await page.unroute("**/popover.css",cssRoute); }
}

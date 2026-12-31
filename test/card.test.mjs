import {test} from 'node:test';import assert from 'node:assert/strict';import {Window} from 'happy-dom';
const window=new Window();for(const key of ['window','document','customElements','HTMLElement','Document','CSSStyleSheet','ShadowRoot','Node','Event','CustomEvent'])globalThis[key]=window[key];
await import('../custom_components/vallox_autopilot/www/vallox-autopilot-card.js');
const attrs={controller:'vallox_autopilot',requested_speed:30,actual_speed:35,desired_speed:40,home:true,home_humidity:50,shower_humidity:64,co2:1200,home_rag:'green',shower_rag:'amber',co2_rag:'amber',bindings:{fan_entity:'fan.native'},settings:{boost_minutes:15},entities:{automation:'switch.renamed_auto',boost:'button.renamed_boost',cancel_boost:'button.cancel',home_speed:'number.speed'},events:[]};
function fixture(){const calls=[];const card=document.createElement('vallox-autopilot-card');card.setConfig({entity:'sensor.test'});card.hass={states:{'fan.native':{state:'on',attributes:{percentage:36}},'sensor.test':{state:'Shower humidity',attributes:structuredClone(attrs)},'switch.renamed_auto':{state:'off',attributes:{}},'button.renamed_boost':{state:'unknown',attributes:{}},'button.cancel':{state:'unknown',attributes:{}},'number.speed':{state:'30',attributes:{friendly_name:'Home speed',min:10,max:100,step:1,unit_of_measurement:'%'}}},callService:async(...args)=>calls.push(args)};document.body.append(card);return{card,calls}}
function button(card,label){return [...card.shadowRoot.querySelectorAll('button')].find(b=>b.textContent.replace(/\s+/g,' ').includes(label)||(b.getAttribute('aria-label')??'').includes(label))}
test('renamed entity actions use server mappings, no guessed IDs',async()=>{const{card,calls}=fixture();await card.updateComplete;button(card,'Boost').click();await card.updateComplete;assert.deepEqual(calls[0],['button','press',{entity_id:'button.renamed_boost'}]);card.remove()});
test('hero has no automation switch or demand reason',async()=>{const{card}=fixture();await card.updateComplete;const hero=card.shadowRoot.querySelector('.hero');assert.equal(hero.querySelector('[role=switch]'),null);assert.equal(hero.querySelector('.hero-top'),null);assert.doesNotMatch(hero.textContent,/Shower humidity/);card.remove()});
test('main speed shows the acknowledged native fan setting, not target or unit telemetry',async()=>{const{card}=fixture();await card.updateComplete;assert.equal(card.shadowRoot.querySelector('.family-main-value').textContent,'36%');assert.equal(card.shadowRoot.querySelector('.family-level-meter.speed-meter>.family-level-fill').style.width,'36%');assert.match(card.shadowRoot.querySelector('.family-main-label').textContent,/Fan setting/);assert.equal(card.shadowRoot.querySelector('.speed-meter').getAttribute('role'),'meter');assert.equal(card.shadowRoot.querySelector('.speed-meter').getAttribute('aria-valuenow'),'36');assert.doesNotMatch(card.shadowRoot.querySelector('.hero').textContent,/Reported speed|35|40|30/);assert.equal(card.shadowRoot.querySelectorAll('.family-device-disc[data-tone]').length,3);button(card,'Details').click();await card.updateComplete;assert.match(card.shadowRoot.textContent,/Unit-reported speed35\u00a0%/);card.remove()});
test('unavailable unit report does not hide a valid native setting or animate',async()=>{const{card}=fixture();card.hass.states['sensor.test'].attributes.actual_speed=null;await card.updateComplete;assert.equal(card.shadowRoot.querySelector('.family-main-value').textContent,'36%');assert.equal(card.shadowRoot.querySelector('.family-level-meter.speed-meter>.family-level-fill').style.width,'36%');assert.equal(card.shadowRoot.querySelector('.flowing'),null);card.remove()});
test('off fan reports zero despite a remembered nonzero percentage',async()=>{const{card}=fixture();card.hass.states['fan.native'].state='off';await card.updateComplete;assert.equal(card.shadowRoot.querySelector('.family-main-value').textContent,'0%');assert.equal(card.shadowRoot.querySelector('.family-level-meter.speed-meter>.family-level-fill').style.width,'0%');assert.equal(card.shadowRoot.querySelector('.flowing'),null);card.remove()});
test('invalid or unavailable fan setting never falls back to target or unit telemetry',async()=>{const{card}=fixture();for(const percentage of [null,undefined,NaN,Infinity,-1,101,'50',true]){card.hass.states['fan.native']={state:'on',attributes:{percentage}};card.hass={...card.hass};await card.updateComplete;assert.equal(card.shadowRoot.querySelector('.family-main-value').textContent,'Unavailable');assert.equal(card.shadowRoot.querySelector('.family-level-meter.speed-meter>.family-level-fill').style.width,'0%')}for(const state of ['unavailable','unknown']){card.hass.states['fan.native']={state,attributes:{percentage:80}};card.hass={...card.hass};await card.updateComplete;assert.equal(card.shadowRoot.querySelector('.family-main-value').textContent,'Unavailable')}card.remove()});
test('missing action is disabled',async()=>{const{card}=fixture();delete card.hass.states['button.renamed_boost'];await card.updateComplete;assert.ok(button(card,'Boost').disabled);card.remove()});
test('service errors remain visible',async()=>{const{card}=fixture();card.hass.callService=async()=>{throw Error('Permission denied')};await card.updateComplete;button(card,'Boost').click();await new Promise(r=>setTimeout(r,0));await card.updateComplete;assert.equal(card.shadowRoot.querySelector('[role=alert]').textContent.trim(),'Permission denied');card.remove()});
test('settings edit mapped numbers only after Save and confirmed readback', async () => {
  const {card,calls}=fixture(); await card.updateComplete;
  button(card,'Settings').click(); await card.updateComplete;
  assert.equal(card.shadowRoot.querySelector('input'),null);
  button(card,'Airflow').click(); await card.updateComplete;
  const dialog=card.shadowRoot.querySelector('dialog');
  const input=dialog.querySelector('input'); input.value='35'; input.dispatchEvent(new Event('input'));
  input.dispatchEvent(new Event('change')); await card.updateComplete;
  assert.deepEqual(calls,[]);
  button(card,'Save Home speed').click(); await new Promise(r=>setTimeout(r,0)); await card.updateComplete;
  assert.deepEqual(calls,[['number','set_value',{entity_id:'number.speed',value:35}]]);
  assert.equal(input.disabled,true); assert.match(dialog.textContent,/Waiting for Home Assistant/);
  card.shadowRoot.querySelector('dialog [aria-label=Back]').click(); await card.updateComplete;
  assert.equal(dialog.getAttribute('aria-label'),'Airflow');
  card.hass.states['number.speed'].state='35'; card.hass={...card.hass}; await card.updateComplete; await card.updateComplete;
  assert.equal(input.disabled,false); assert.ok(!button(card,'Save Home speed'));
  card.shadowRoot.querySelector('dialog [aria-label=Back]').click(); await card.updateComplete;
  assert.equal(dialog.getAttribute('aria-label'),'Settings'); card.remove();
});

function curveFixture(){const {card,calls}=fixture();const a=card.hass.states['sensor.test'].attributes;Object.assign(a.settings,{home_speed:30,away_speed:10,boost_speed:80,winter_rh_reduction:5});a.curve_revisions={};a.response_curves={};for(const [key,x1,x2] of [['home',56,66],['shower',60,75],['excess',8,20],['co2',1000,1400]])a.response_curves[key]={home:[{x:x1,y:30},{x:x2,y:80}],away:[{x:x1,y:10},{x:x2,y:80}]};card.hass.callService=async(...args)=>{calls.push(args);if(args[0]==='vallox_autopilot'){const e=args[2],key=e.curve+':'+e.profile;if(e.expected_revision!==(a.curve_revisions[key]??0))throw Error('Curve changed elsewhere');a.response_curves[e.curve][e.profile]=structuredClone(e.points);a.curve_revisions[key]=(a.curve_revisions[key]??0)+1;card.hass={...card.hass}}};return{card,calls}}
async function editor(card){await card.updateComplete;button(card,'Settings').click();await card.updateComplete;const curves=card.shadowRoot.querySelector('vallox-response-curves');await curves.updateComplete;button(curves,'Home humidity').click();await curves.updateComplete;return curves}
async function settled(card,curves){await new Promise(r=>setTimeout(r,0));await card.updateComplete;await curves.updateComplete}
test('point editor adds and removes shared points with revision checks',async()=>{const{card,calls}=curveFixture();const c=await editor(card);assert.equal(c.shadowRoot.querySelectorAll('input[type=range]').length,0);assert.equal(c.shadowRoot.querySelectorAll('.point').length,2);button(c,'Add point').click();await settled(card,c);assert.equal(c.shadowRoot.querySelectorAll('.point').length,3);assert.deepEqual(calls[0],['vallox_autopilot','set_response_curve',{entity_id:'sensor.test',curve:'home',profile:'home',points:[{x:56,y:30},{x:61,y:55},{x:66,y:80}],expected_revision:0}]);button(c,'Remove point').click();await settled(card,c);assert.equal(c.shadowRoot.querySelectorAll('.point').length,2);assert.equal(calls[1][2].expected_revision,1);assert.equal(button(c,'Remove point').disabled,true);card.remove()});
test('keyboard edits enforce neighbours and save on release, not each movement',async()=>{const{card,calls}=curveFixture();const c=await editor(card);const point=c.shadowRoot.querySelector('.point');point.dispatchEvent(new window.KeyboardEvent('keydown',{key:'ArrowRight'}));await c.updateComplete;assert.equal(calls.length,0);point.dispatchEvent(new window.KeyboardEvent('keyup',{key:'ArrowRight'}));await settled(card,c);assert.equal(calls[0][2].points[0].x,57);assert.equal(calls[0][2].points[0].y,30);card.remove()});
test('point inputs and Away curves are independent',async()=>{const{card,calls}=curveFixture();const c=await editor(card);button(c,'Away').click();await c.updateComplete;const input=c.shadowRoot.querySelector('input[aria-label="Point fan speed"]');input.value='20';input.dispatchEvent(new Event('change'));await settled(card,c);assert.equal(calls[0][2].profile,'away');assert.equal(calls[0][2].points[0].y,20);assert.equal(card.hass.states['sensor.test'].attributes.response_curves.home.home[0].y,30);card.remove()});
test('save failure retains draft and reload takes latest shared curve',async()=>{const{card}=curveFixture();const c=await editor(card);card.hass.callService=async()=>{throw Error('Curve changed elsewhere')};button(c,'Add point').click();await settled(card,c);assert.equal(c.shadowRoot.querySelectorAll('.point').length,3);assert.match(c.shadowRoot.querySelector('[role=alert]').textContent,/changed elsewhere/);assert.match(c.shadowRoot.textContent,/Not saved/);button(c,'Reload shared curve').click();await c.updateComplete;assert.equal(c.shadowRoot.querySelectorAll('.point').length,2);card.remove()});
test('winter explains shifted activation without moving editable normal coordinates',async()=>{const{card}=curveFixture();card.hass.states['sensor.test'].attributes.winter=true;const c=await editor(card);assert.match(c.shadowRoot.textContent,/5 points earlier/);assert.equal(c.shadowRoot.querySelector('input[aria-label="Point input"]').value,'56');card.shadowRoot.querySelector('dialog [aria-label=Back]').click();await settled(card,c);button(c,'CO₂').click();await c.updateComplete;assert.doesNotMatch(c.shadowRoot.textContent,/points earlier/);card.remove()});
test('unknown sauna and faulty input are explained separately',async()=>{const{card}=fixture();Object.assign(card.hass.states['sensor.test'].attributes,{sauna_inhibited:true,sauna_active:null,degraded:true,input_issues:[{entity_id:'sensor.current',name:'Sauna phase 1',reason:'Unavailable'}]});await card.updateComplete;assert.match(card.shadowRoot.textContent,/Sauna status unavailable/);assert.doesNotMatch(card.shadowRoot.textContent,/paused for sauna\./);assert.match(card.shadowRoot.textContent,/Sauna phase 1/);assert.match(card.shadowRoot.textContent,/Sensor fallback/);card.remove()});

test('header opens settings and hands native controls back to HA while telemetry drives decorative speed',async()=>{const{card}=fixture();card.hass.states['sensor.test'].attributes.bindings.actual_speed_entity='sensor.report';card.hass.states['sensor.report']={state:'50',attributes:{}};await card.updateComplete;assert.equal(card.shadowRoot.querySelector('.family-main-value').textContent,'36%');assert.equal(card.shadowRoot.querySelector('.airflow').style.getPropertyValue('--airflow-duration'),'2.4s');let id;card.addEventListener('hass-more-info',e=>id=e.detail.entityId);assert.equal(card.shadowRoot.querySelector('.family-main-reading').tagName,'SPAN');const controls=card.shadowRoot.querySelector('header [aria-label="Settings"]');assert.equal(controls.querySelector('ha-icon').getAttribute('icon'),'mdi:cog-outline');controls.click();await card.updateComplete;assert.equal(id,undefined);assert.ok(card.shadowRoot.querySelector('dialog').open);button(card,'Native controls').click();await card.updateComplete;assert.equal(id,'fan.native');assert.equal(card.shadowRoot.querySelector('dialog'),null);card.hass={...card.hass,states:{...card.hass.states,'sensor.report':{state:'unavailable',attributes:{}}}};await card.updateComplete;assert.equal(card.shadowRoot.querySelector('.family-main-value').textContent,'36%');assert.equal(card.shadowRoot.querySelector('.flowing'),null);card.remove()});

test('curve summaries are compact and navigation preserves a failed edit',async()=>{const{card}=curveFixture();await card.updateComplete;button(card,'Settings').click();await card.updateComplete;const c=card.shadowRoot.querySelector('vallox-response-curves');await c.updateComplete;assert.equal(c.shadowRoot.querySelectorAll('.curve-summary').length,4);assert.equal(c.shadowRoot.querySelector('.graph'),null);button(c,'Home humidity').click();await c.updateComplete;card.hass.callService=async()=>{throw Error('Offline')};button(c,'Add point').click();await settled(card,c);button(card,'History').click();await card.updateComplete;assert.equal(card.tab,'settings');assert.match(card.shadowRoot.textContent,/Discard unsaved curve changes/);button(card,'Keep editing').click();await card.updateComplete;button(c,'Reload shared curve').click();await c.updateComplete;button(card,'History').click();await card.updateComplete;assert.equal(card.tab,'history');card.remove()});

test('history uses native cards with configured entities and selected period',async()=>{const configs=[];window.loadCardHelpers=async()=>({createCardElement(config){configs.push(config);return document.createElement('div')}});const{card}=fixture();Object.assign(card.hass.states['sensor.test'].attributes.entities,{fan_setting:'sensor.renamed_speed'});Object.assign(card.hass.states['sensor.test'].attributes.bindings,{co2_entity:'sensor.renamed_co2'});card.hass.states['sensor.renamed_speed']={state:'32',attributes:{}};card.hass.states['sensor.renamed_co2']={state:'800',attributes:{}};await card.updateComplete;button(card,'History').click();await card.updateComplete;const h=card.shadowRoot.querySelector('vallox-ventilation-history');await settled(card,h);assert.equal(h.shadowRoot.querySelector('[role=radiogroup] [aria-checked=true]').textContent.trim(),'24 hours');assert.deepEqual(configs[0],{type:'history-graph',hours_to_show:24,entities:[{entity:'sensor.renamed_speed',name:'Fan setting'}]});button(h,'CO₂').click();await settled(card,h);assert.equal(configs.at(-1).entities[0].entity,'sensor.renamed_co2');button(h,'72 hours').click();await settled(card,h);assert.equal(configs.at(-1).hours_to_show,72);assert.equal(h.chart.hass,card.hass);card.remove();delete window.loadCardHelpers});

test('obsolete history requests cannot replace the current selection',async()=>{let resolve;window.loadCardHelpers=()=>new Promise(r=>resolve=r);const h=document.createElement('vallox-ventilation-history');h.hass={states:{'sensor.speed':{state:'20'},'sensor.co2':{state:'800'}}};h.readings={entities:{fan_setting:'sensor.speed'},bindings:{co2_entity:'sensor.co2'}};document.body.append(h);await h.updateComplete;const first=resolve;h.selected='co2';await h.updateComplete;const latest=resolve;const make={createCardElement(config){const el=document.createElement('div');el.dataset.entity=config.entities[0].entity;return el}};latest(make);await new Promise(r=>setTimeout(r,0));await h.updateComplete;first(make);await new Promise(r=>setTimeout(r,0));assert.equal(h.chart.dataset.entity,'sensor.co2');h.remove();delete window.loadCardHelpers});
test('pending target does not masquerade as acknowledged native setting',async()=>{const{card}=fixture();const a=card.hass.states['sensor.test'].attributes;Object.assign(a,{speed_refresh_pending:true,desired_speed:80,requested_speed:80});await card.updateComplete;assert.equal(card.shadowRoot.querySelector('.family-main-value').textContent,'36%');card.hass.states['fan.native'].attributes.percentage=80;card.hass={...card.hass};await card.updateComplete;assert.equal(card.shadowRoot.querySelector('.family-main-value').textContent,'80%');card.remove()});
test('stale native unit telemetry stops motion but does not hide fan setting',async()=>{const{card}=fixture();const a=card.hass.states['sensor.test'].attributes;a.actual_speed_stale=true;a.bindings.actual_speed_entity='sensor.actual';card.hass.states['sensor.actual']={state:'33',attributes:{}};await card.updateComplete;assert.equal(card.shadowRoot.querySelector('.family-main-value').textContent,'36%');assert.equal(card.shadowRoot.querySelector('.flowing'),null);button(card,'Details').click();await card.updateComplete;assert.match(card.shadowRoot.textContent,/Unit-reported speedUnavailable/);card.remove()});
function telemetry(card,readings={}){const a=card.hass.states['sensor.test'].attributes;Object.assign(a.bindings,{supply_fan_speed_entity:'sensor.supply_rpm',extract_fan_speed_entity:'sensor.extract_rpm',post_heater_entity:'binary_sensor.post_heater'});Object.assign(a,{supply_fan_rpm:906,extract_fan_rpm:1042,post_heater_active:false},readings);card.hass={...card.hass}}
test('measured RPM and post-heater status are compact, binding-aware and open native entities',async()=>{const{card}=fixture();await card.updateComplete;assert.equal(card.shadowRoot.querySelector('.family-telemetry'),null);telemetry(card);await card.updateComplete;const items=[...card.shadowRoot.querySelectorAll('.hero .family-telemetry-cell')];assert.equal(items.length,3);assert.match(items[0].textContent,/Supply fan906 rpm/);assert.match(items[1].textContent,/Extract fan1,042 rpm/);assert.match(items[2].textContent,/Post-heaterOff/);assert.equal(items[2].classList.contains('on'),false);assert.ok(items.every(item=>item.firstElementChild.localName==='ha-icon'));let id;card.addEventListener('hass-more-info',e=>id=e.detail.entityId);items[1].click();assert.equal(id,'sensor.extract_rpm');telemetry(card,{post_heater_active:true});await card.updateComplete;assert.match(card.shadowRoot.querySelector('.family-telemetry-cell.on').textContent,/Post-heaterActive/);card.remove()});
test('configured missing telemetry stays unknown and never animates as measured movement',async()=>{const{card}=fixture();telemetry(card,{supply_fan_rpm:null,extract_fan_rpm:null,post_heater_active:null});await card.updateComplete;assert.equal([...card.shadowRoot.querySelectorAll('.family-telemetry-value')].every(el=>el.textContent==='Unavailable'),true);assert.equal(card.shadowRoot.querySelector('.flowing'),null);telemetry(card,{supply_fan_rpm:0,extract_fan_rpm:0,post_heater_active:false});await card.updateComplete;assert.equal(card.shadowRoot.querySelector('.flowing'),null);telemetry(card,{supply_fan_rpm:0,extract_fan_rpm:1042});await card.updateComplete;assert.ok(card.shadowRoot.querySelector('.flowing'));card.hass.states['sensor.test'].state='unavailable';card.hass={...card.hass};await card.updateComplete;assert.equal([...card.shadowRoot.querySelectorAll('.family-telemetry-value')].every(el=>el.textContent==='Unavailable'),true);assert.equal(card.shadowRoot.querySelector('.flowing'),null);card.remove()});
test('RPM history uses native measured sensors separately from percentage series',async()=>{const configs=[];window.loadCardHelpers=async()=>({createCardElement(config){configs.push(config);return document.createElement('div')}});const{card}=fixture();telemetry(card);const a=card.hass.states['sensor.test'].attributes;Object.assign(a.entities,{fan_setting:'sensor.setting',desired_speed:'sensor.target'});a.bindings.actual_speed_entity='sensor.operating';Object.assign(card.hass.states,{'sensor.operating':{state:'35',attributes:{}},'sensor.setting':{state:'36',attributes:{}},'sensor.target':{state:'40',attributes:{}},'sensor.supply_rpm':{state:'906',attributes:{}},'sensor.extract_rpm':{state:'1042',attributes:{}}});await card.updateComplete;button(card,'History').click();await card.updateComplete;const h=card.shadowRoot.querySelector('vallox-ventilation-history');await settled(card,h);assert.deepEqual(configs.at(-1).entities,[{entity:'sensor.setting',name:'Fan setting'},{entity:'sensor.target',name:'Controller target'},{entity:'sensor.operating',name:'Unit operating level'}]);button(h,'Fan RPM').click();await settled(card,h);assert.deepEqual(configs.at(-1).entities,[{entity:'sensor.supply_rpm',name:'Supply fan'},{entity:'sensor.extract_rpm',name:'Extract fan'}]);card.remove();delete window.loadCardHelpers});
test('confirmed fan movement remains distinct from the zero requested setting',async()=>{const{card}=fixture();telemetry(card);card.hass.states['fan.native'].state='off';await card.updateComplete;assert.equal(card.shadowRoot.querySelector('.family-main-value').textContent,'0%');assert.ok(card.shadowRoot.querySelector('.flowing'));telemetry(card,{supply_fan_rpm:0,extract_fan_rpm:0});await card.updateComplete;assert.equal(card.shadowRoot.querySelector('.flowing'),null);card.remove()});


test('unavailable metrics have a neutral accessible state and no fabricated units', async () => {
  const {card,calls}=fixture();
  Object.assign(card.hass.states['sensor.test'].attributes,{home_humidity:null,home_rag:'green'});
  await card.updateComplete;
  const metric=card.shadowRoot.querySelector('.family-tile-grid .family-device-face');
  assert.equal(metric.tagName,'DIV');
  // The short label, and the word it leaves out for a screen reader: each once.
  assert.equal(metric.querySelector('.family-device-name').textContent,'Home');
  assert.equal(metric.parentElement.querySelector('.family-visually-hidden').textContent,'humidity');
  assert.equal(metric.parentElement.textContent.match(/home/gi).length,1);
  assert.equal(metric.querySelector('[data-tone]'),null);
  assert.equal(metric.querySelector('small'),null);
  assert.equal(metric.querySelector('.family-device-value'),null);
  assert.equal(metric.querySelector('.family-device-state').textContent.trim(),'Unavailable');
  assert.doesNotMatch(metric.textContent,/In range/);
  assert.equal(calls.length,0);
  card.remove();
});
test('mapped metrics keep native more-info and passive details are not buttons', async () => {
  const {card,calls}=fixture();
  Object.assign(card.hass.states['sensor.test'].attributes.bindings,{co2_entity:'sensor.co2'});
  await card.updateComplete;
  const metric=card.shadowRoot.querySelectorAll('.family-tile-grid .family-device-face')[2];
  assert.equal(metric.getAttribute('aria-label'),'CO₂: 1,200 ppm; Watch. Open details');
  let entity;card.addEventListener('hass-more-info',e=>entity=e.detail.entityId);
  metric.click();assert.equal(entity,'sensor.co2');
  button(card,'Details').click();await card.updateComplete;
  const profile=[...card.shadowRoot.querySelectorAll('.family-fact')].find(el=>el.textContent.includes('Native profile'));
  assert.equal(profile.tagName,'DIV');
  assert.equal(calls.length,0);
  card.remove();
});

test('settings modal and curve child share one dialog and retain the live overview', async () => {
  const { card, calls } = curveFixture(); await card.updateComplete;
  const hero = card.shadowRoot.querySelector('.hero');
  const opener = card.shadowRoot.querySelector('header [aria-label="Settings"]');
  opener.focus(); opener.click(); await card.updateComplete;
  const dialog = card.shadowRoot.querySelector('dialog');
  const curves = card.shadowRoot.querySelector('vallox-response-curves'); await curves.updateComplete;
  assert.equal(dialog.open, true);
  assert.equal(dialog.getAttribute('aria-label'), 'Settings');
  assert.equal(dialog.classList.contains('long'), false);
  button(curves, 'Home humidity').click(); await settled(card, curves);
  assert.equal(card.shadowRoot.querySelector('dialog'), dialog);
  assert.equal(card.shadowRoot.querySelector('vallox-response-curves'), curves);
  assert.equal(dialog.getAttribute('aria-label'), 'Home humidity');
  assert.equal(dialog.classList.contains('long'), true);
  assert.equal(curves.shadowRoot.querySelector('[aria-label="Back to response curves"]'), null);
  card.shadowRoot.querySelector('dialog [aria-label="Back"]').click(); await settled(card, curves);
  assert.equal(dialog.getAttribute('aria-label'), 'Settings');
  assert.equal(curves.editing, false);
  assert.equal(dialog.classList.contains('long'), false);
  assert.equal(card.shadowRoot.querySelector('.hero'), hero);
  card.shadowRoot.querySelector('dialog [aria-label="Close Settings"]').click(); await card.updateComplete;
  assert.equal(card.shadowRoot.querySelector('dialog'), null);
  assert.equal(card.shadowRoot.activeElement, opener);
  assert.deepEqual(calls, []); card.remove();
});

test('failed curve draft survives Escape and Back until shared discard is confirmed', async () => {
  const { card } = curveFixture(); const curves = await editor(card);
  card.hass.callService = async () => { throw Error('Offline'); };
  button(curves, 'Add point').click(); await settled(card, curves);
  const draft = structuredClone(curves.draft);
  const dialog = card.shadowRoot.querySelector('dialog');
  dialog.dispatchEvent(new Event('cancel', { cancelable: true })); await card.updateComplete;
  assert.ok(dialog.open); assert.deepEqual(curves.draft, draft);
  assert.ok(card.shadowRoot.querySelector('[aria-label="Unsaved changes"]'));
  dialog.dispatchEvent(new Event('cancel', { cancelable: true })); await card.updateComplete;
  assert.equal(card.shadowRoot.querySelector('[aria-label="Unsaved changes"]'), null);
  assert.deepEqual(curves.draft, draft);
  card.shadowRoot.querySelector('dialog [aria-label="Back"]').click(); await card.updateComplete;
  button(card, 'Discard changes').click(); await settled(card, curves);
  assert.equal(dialog.getAttribute('aria-label'), 'Settings');
  assert.equal(curves.draft, null); assert.equal(curves.editing, false);
  assert.equal(curves.shadowRoot.querySelectorAll('.curve-summary').length, 4);
  card.remove();
});

test('pending curve saves and revision acknowledgement block dismissal without discarding data', async () => {
  const { card } = curveFixture(); const curves = await editor(card);
  let finish; card.hass.callService = () => new Promise(resolve => { finish = resolve; });
  button(curves, 'Add point').click(); await settled(card, curves);
  const dialog = card.shadowRoot.querySelector('dialog');
  card.shadowRoot.querySelector('dialog [aria-label="Close Home humidity"]').click(); await card.updateComplete;
  assert.ok(dialog.open); assert.ok(curves.draft); assert.equal(curves.saving, true);
  assert.match(dialog.textContent, /Wait for the curve edit/);
  finish(); await settled(card, curves);
  assert.notEqual(curves.pendingRevision, null);
  dialog.dispatchEvent(new Event('cancel', { cancelable: true })); await card.updateComplete;
  assert.ok(dialog.open); assert.ok(curves.draft);
  const a = card.hass.states['sensor.test'].attributes;
  a.response_curves.home.home = structuredClone(curves.draft);
  a.curve_revisions['home:home'] = 1;
  card.hass = { ...card.hass }; await settled(card, curves);
  assert.equal(curves.pendingRevision, null); assert.equal(curves.draft, null);
  dialog.dispatchEvent(new Event('cancel', { cancelable: true })); await card.updateComplete;
  assert.equal(card.shadowRoot.querySelector('dialog'), null); card.remove();
});

test('native handoff waits for dirty curve confirmation and dismissal sends no device command', async () => {
  const { card, calls } = curveFixture(); const curves = await editor(card);
  card.hass.callService = async () => { throw Error('Offline'); };
  button(curves, 'Add point').click(); await settled(card, curves);
  let entity;
  card.addEventListener('hass-more-info', e => {
    assert.equal(card.shadowRoot.querySelector('dialog').open, false);
    entity = e.detail.entityId;
  });
  card.more('fan.native'); await card.updateComplete;
  assert.equal(entity, undefined); assert.ok(curves.draft);
  button(card, 'Discard changes').click(); await card.updateComplete;
  assert.equal(entity, 'fan.native'); assert.equal(card.shadowRoot.querySelector('dialog'), null);
  assert.equal(calls.length, 0); card.remove();
});

async function settingGroup(card) {
  await card.updateComplete; button(card,'Settings').click(); await card.updateComplete;
  button(card,'Airflow').click(); await card.updateComplete;
  return card.shadowRoot.querySelector('input');
}
function typeNumber(input,value){input.value=value;input.dispatchEvent(new Event('input'))}
test('settings drafts survive telemetry and Back/X protect unfinished changes', async()=>{
  const{card,calls}=fixture(); const input=await settingGroup(card);
  input.focus();typeNumber(input,'37');await card.updateComplete;
  card.hass={...card.hass}; await card.updateComplete;
  assert.equal(card.shadowRoot.querySelector('input'),input);assert.equal(input.value,'37');assert.equal(card.shadowRoot.activeElement,input);
  card.shadowRoot.querySelector('dialog [aria-label=Back]').click();await card.updateComplete;
  assert.match(card.shadowRoot.textContent,/Discard unsaved settings/);
  button(card,'Keep editing').click();await card.updateComplete;
  assert.equal(card.shadowRoot.querySelector('input').value,'37');
  card.shadowRoot.querySelector('dialog').dispatchEvent(new Event('cancel',{cancelable:true}));await card.updateComplete;
  button(card,'Discard changes').click();await card.updateComplete;
  assert.equal(card.shadowRoot.querySelector('dialog'),null);assert.deepEqual(calls,[]);card.remove();
});
test('an unfinished number stays in the field, so -5 cannot become 5',async()=>{
  const{card,calls}=fixture();const input=await settingGroup(card);
  // A browser reports "-" as an empty value and keeps the sign on screen; writing the value back would erase it.
  let shown='0';const writes=[];
  Object.defineProperty(input,'value',{configurable:true,get:()=>shown,set:value=>{writes.push(value);shown=value}});
  const type=async value=>{shown=value;input.dispatchEvent(new Event('input'));await card.updateComplete};
  await type('');assert.deepEqual(writes,[]);
  card.hass={...card.hass};await card.updateComplete;assert.deepEqual(writes,[]);
  input.dispatchEvent(new window.KeyboardEvent('keydown',{key:'Enter'}));await card.updateComplete;
  assert.match(card.shadowRoot.textContent,/Enter a value from 10 to 100/);assert.deepEqual(writes,[]);assert.deepEqual(calls,[]);
  await type('-5');assert.deepEqual(writes,[]);card.remove();
});
test('external number changes keep the draft and require explicit reload before overwrite',async()=>{
  const{card,calls}=fixture();const input=await settingGroup(card);typeNumber(input,'35');await card.updateComplete;
  card.hass.states['number.speed'].state='40';card.hass={...card.hass};await card.updateComplete;
  assert.equal(input.value,'35');assert.match(card.shadowRoot.textContent,/Changed elsewhere: 40/);
  assert.equal(button(card,'Save Home speed').disabled,true);
  button(card,'Reload current value').click();await card.updateComplete;
  assert.equal(input.value,'40');assert.ok(!button(card,'Save Home speed'));assert.deepEqual(calls,[]);card.remove();
});
test('empty, out-of-range and off-step values never send setting commands',async()=>{
  const{card,calls}=fixture();card.hass.states['number.speed'].attributes.step=5;
  const input=await settingGroup(card);
  for(const invalid of ['', '9', '101', '32']) {typeNumber(input,invalid);await card.updateComplete;button(card,'Save Home speed').click();await card.updateComplete;assert.match(card.shadowRoot.textContent,/Enter a value from 10 to 100/)}
  assert.deepEqual(calls,[]);card.remove();
});
test('failed number saves keep editable drafts and a visible error',async()=>{
  const{card}=fixture();const input=await settingGroup(card);card.hass.callService=async()=>{throw Error('Permission denied')};
  typeNumber(input,'35');await card.updateComplete;button(card,'Save Home speed').click();await new Promise(r=>setTimeout(r,0));await card.updateComplete;
  assert.equal(input.value,'35');assert.equal(input.disabled,false);assert.match(card.shadowRoot.querySelector('dialog').textContent,/Permission denied/);
  card.shadowRoot.querySelector('dialog [aria-label=Back]').click();await card.updateComplete;assert.match(card.shadowRoot.textContent,/Discard unsaved settings/);card.remove();
});
test('number mapping changes cannot redirect a draft to another entity',async()=>{
  const{card,calls}=fixture();const input=await settingGroup(card);typeNumber(input,'35');await card.updateComplete;
  card.hass.states['number.other']={state:'30',attributes:{...card.hass.states['number.speed'].attributes}};
  card.hass.states['sensor.test'].attributes.entities.home_speed='number.other';card.hass={...card.hass};await card.updateComplete;
  assert.equal(input.disabled,true);assert.equal(button(card,'Save Home speed').disabled,true);assert.deepEqual(calls,[]);card.remove();
});
test('late failed save after reconfiguration cannot alter the new settings flow',async()=>{
  const{card}=fixture();const input=await settingGroup(card);let reject;card.hass.callService=()=>new Promise((_,r)=>reject=r);
  typeNumber(input,'35');await card.updateComplete;button(card,'Save Home speed').click();await card.updateComplete;
  card.setConfig({entity:'sensor.test',name:'Renamed'});await card.updateComplete;
  button(card,'Settings').click();await card.updateComplete;reject(Error('Old request failed'));await new Promise(r=>setTimeout(r,0));await card.updateComplete;
  assert.equal(card.shadowRoot.querySelector('dialog').getAttribute('aria-label'),'Settings');assert.doesNotMatch(card.shadowRoot.textContent,/Old request failed/);card.remove();
});
test('unavailable numbers remain non-editable without producing an unsaved draft',async()=>{
  const{card,calls}=fixture();card.hass.states['number.speed'].state='unavailable';const input=await settingGroup(card);
  assert.equal(input.disabled,true);card.shadowRoot.querySelector('dialog [aria-label=Back]').click();await card.updateComplete;
  assert.equal(card.shadowRoot.querySelector('dialog').getAttribute('aria-label'),'Settings');assert.deepEqual(calls,[]);card.remove();
});
test('untouched settings follow telemetry without becoming conflicting drafts',async()=>{
  const{card,calls}=fixture();const input=await settingGroup(card);
  card.hass.states['number.speed'].state='40';card.hass={...card.hass};await card.updateComplete;await card.updateComplete;
  assert.equal(input.value,'40');assert.doesNotMatch(card.shadowRoot.textContent,/Changed elsewhere/);
  card.shadowRoot.querySelector('dialog [aria-label=Back]').click();await card.updateComplete;
  assert.equal(card.shadowRoot.querySelector('dialog').getAttribute('aria-label'),'Settings');assert.deepEqual(calls,[]);card.remove();
});
test('unconfirmed setting requests time out without losing the draft or trapping navigation',async(t)=>{
  const{card,calls}=fixture();const input=await settingGroup(card);
  t.mock.timers.enable({apis:['setTimeout']});
  typeNumber(input,'35');await card.updateComplete;button(card,'Save Home speed').click();await card.updateComplete;
  card.shadowRoot.querySelector('dialog [aria-label=Back]').click();await card.updateComplete;
  assert.equal(card.shadowRoot.querySelector('dialog').getAttribute('aria-label'),'Airflow');
  t.mock.timers.tick(15000);await card.updateComplete;
  assert.equal(input.value,'35');assert.equal(input.disabled,false);assert.match(card.shadowRoot.querySelector('dialog').textContent,/No confirmation received/);
  assert.doesNotMatch(card.shadowRoot.querySelector('dialog').textContent,/Wait for the setting to be confirmed/);
  card.shadowRoot.querySelector('dialog [aria-label=Back]').click();await card.updateComplete;
  assert.match(card.shadowRoot.textContent,/Discard unsaved settings/);assert.equal(calls.length,1);card.remove();
});
test('modal launchers use one cog and restore the clicked opener without relying on click focus',async()=>{
  const{card,calls}=fixture();await card.updateComplete;
  const opener=card.shadowRoot.querySelector('header [aria-label="Settings"]');
  assert.equal(card.shadowRoot.querySelectorAll('[aria-label="Settings"]').length,1);
  assert.equal(opener.querySelector('ha-icon').getAttribute('icon'),'mdi:cog-outline');
  for(const launcher of card.shadowRoot.querySelectorAll('[aria-haspopup="dialog"]'))assert.equal(launcher.hasAttribute('aria-expanded'),false);
  opener.click();await card.updateComplete;
  card.shadowRoot.querySelector('dialog [title="Close"]').click();await card.updateComplete;
  assert.equal(card.shadowRoot.activeElement,opener);assert.deepEqual(calls,[]);card.remove();
});
test('boost and resume presses show shared pending feedback until the request settles',async()=>{
  const{card,calls}=fixture();const a=card.hass.states['sensor.test'].attributes;
  a.hold_until=1;a.entities.resume='button.resume';card.hass.states['button.resume']={state:'unknown',attributes:{}};
  let finish;card.hass.callService=(...args)=>{calls.push(args);return new Promise(r=>finish=r)};
  await card.updateComplete;button(card,'Boost').click();await card.updateComplete;
  const boost=card.shadowRoot.querySelector('.family-device-face[aria-busy="true"]');
  assert.equal(boost.getAttribute('aria-label'),'Starting boost…');assert.match(boost.textContent,/Starting…/);assert.ok(boost.querySelector('.family-pending-indicator'));
  // It keeps the focus, and a second press sends nothing.
  assert.equal(boost.getAttribute('aria-disabled'),'true');assert.equal(boost.disabled,false);boost.click();assert.equal(calls.length,1);
  assert.ok(button(card,'Resume auto').disabled);assert.equal(button(card,'Resume auto').getAttribute('aria-busy'),'false');
  finish();await new Promise(r=>setTimeout(r,0));await card.updateComplete;
  assert.equal(card.shadowRoot.querySelector('[aria-busy="true"]'),null);assert.equal(button(card,'Boost').disabled,false);
  button(card,'Resume auto').click();await card.updateComplete;
  assert.equal(button(card,'Resuming…').getAttribute('aria-busy'),'true');assert.deepEqual(calls.at(-1),['button','press',{entity_id:'button.resume'}]);
  finish();await new Promise(r=>setTimeout(r,0));card.remove();
});
test('setting Save stays busy until Home Assistant reads the value back',async()=>{
  const{card}=fixture();const input=await settingGroup(card);typeNumber(input,'35');await card.updateComplete;
  button(card,'Save Home speed').click();await new Promise(r=>setTimeout(r,0));await card.updateComplete;
  const save=button(card,'Save Home speed');assert.equal(save.getAttribute('aria-busy'),'true');assert.match(save.textContent,/Saving…/);
  card.hass.states['number.speed'].state='35';card.hass={...card.hass};await card.updateComplete;await card.updateComplete;
  assert.equal(input.value,'35');assert.equal(input.disabled,false);assert.ok(!button(card,'Save Home speed'));card.remove();
});
test('card notices use shared severity notices with the fallback inputs visible outside the live region',async()=>{
  const{card}=fixture();Object.assign(card.hass.states['sensor.test'].attributes,{sauna_inhibited:true,sauna_active:true,degraded:true,settings:{boost_minutes:15,home_speed:30},input_issues:[{entity_id:'sensor.current',name:'Sauna phase 1',reason:'Unavailable'}]});
  await card.updateComplete;
  assert.equal(card.shadowRoot.querySelector('.notice'),null);
  const notices=[...card.shadowRoot.querySelectorAll('.family-notice')];
  assert.deepEqual(notices.map(n=>n.dataset.tone),['accent','warning']);
  assert.ok(notices.every(n=>n.querySelector('.family-notice-icon')));
  assert.match(notices[1].querySelector('.family-notice-title').textContent,/Sensor fallback · minimum 30%/);
  let id;card.addEventListener('hass-more-info',e=>id=e.detail.entityId);assert.equal(notices[1].querySelector('.family-row'),null);const issues=notices[1].nextElementSibling;assert.ok(issues.classList.contains('input-issues'));assert.equal(issues.closest('[role]')?.getAttribute('role'),'group');assert.match(issues.textContent,/Sauna phase 1\s*Unavailable/);issues.querySelector('.family-row').click();assert.equal(id,'sensor.current');
  card.hass.states['sensor.test'].attributes.sauna_active=null;card.hass={...card.hass};await card.updateComplete;
  assert.equal(card.shadowRoot.querySelector('.family-notice').dataset.tone,'warning');
  card.hass.callService=async()=>{throw Error('Permission denied')};button(card,'Boost').click();await new Promise(r=>setTimeout(r,0));await card.updateComplete;
  assert.equal(card.shadowRoot.querySelector('[role=alert]').dataset.tone,'error');card.remove();
});
test('times and readings follow the Home Assistant profile; older decisions name their date',async()=>{
  const{card}=fixture();const now=Date.now()/1000,a=card.hass.states['sensor.test'].attributes;
  a.events=[{time:now-3*86400,message:'Older'},{time:now,message:'Latest'}];
  card.hass.locale={language:'en',number_format:'decimal_comma',time_format:'24',time_zone:'server'};card.hass.config={time_zone:'UTC'};
  telemetry(card,{supply_fan_rpm:1042.4});await card.updateComplete;
  assert.match(card.shadowRoot.querySelector('.family-telemetry-value').textContent,/^1\.042 rpm$/);
  button(card,'Details').click();await card.updateComplete;
  const decisions=card.shadowRoot.querySelector('.family-disclosure-toggle');
  assert.equal(decisions.getAttribute('aria-expanded'),'false');assert.equal(card.shadowRoot.querySelector('.event'),null);
  decisions.click();await card.updateComplete;assert.equal(decisions.getAttribute('aria-expanded'),'true');
  const times=[...card.shadowRoot.querySelectorAll('.event time')].map(t=>t.textContent);
  assert.match(times[0],/^\d{2}:\d{2}$/);assert.match(times[1],/[A-Z][a-z]{2}/);assert.match(times[1],/\d{2}:\d{2}/);
  card.hass={...card.hass,locale:{language:'en',time_format:'12',time_zone:'server'}};await card.updateComplete;
  assert.match(card.shadowRoot.querySelector('.event time').textContent,/AM|PM/);card.remove();
});
test('sauna notice states the speed limit or why it is lifted',async()=>{
  const{card}=fixture();const a=card.hass.states['sensor.test'].attributes;Object.assign(a,{sauna_inhibited:true,sauna_active:true});
  const text=async()=>{card.hass={...card.hass};await card.updateComplete;return card.shadowRoot.querySelector('.family-notice').textContent};
  assert.doesNotMatch(await text(),/limit/);
  a.sauna_speed_limit=40;assert.match(await text(),/Automatic speed limited to 40%\./);
  a.sauna_speed_limit=null;a.sauna_limit_lifted=true;assert.match(await text(),/Speed limit lifted while CO₂ is high\./);card.remove();
});
test('empty decisions and unbound or missing details use the shared wording',async()=>{
  const{card}=fixture();await card.updateComplete;button(card,'Details').click();await card.updateComplete;
  card.shadowRoot.querySelector('.family-disclosure-toggle').click();await card.updateComplete;
  assert.match(card.shadowRoot.querySelector('.family-disclosure .family-async-state').textContent,/No decisions yet/);
  const rows=[...card.shadowRoot.querySelectorAll('.family-fact')];
  assert.match(rows.find(r=>r.textContent.includes('Filter service')).textContent,/Not configured/);
  const sauna=rows.find(r=>r.textContent.includes('Sauna'));assert.ok(sauna.querySelector('.family-fact-value.family-unavailable'));card.remove();
});
test('history keeps empty, loading and failed states distinct with one retry',async()=>{
  let attempts=0;window.loadCardHelpers=async()=>{attempts++;throw Error('Could not load history')};
  const h=document.createElement('vallox-ventilation-history');h.hass={states:{'sensor.co2':{state:'800'}}};h.readings={entities:{},bindings:{co2_entity:'sensor.co2'}};
  document.body.append(h);await h.updateComplete;await new Promise(r=>setTimeout(r,0));await h.updateComplete;
  assert.equal(h.shadowRoot.querySelector('h2'),null);
  assert.match(h.shadowRoot.querySelector('.family-async-state').textContent,/No configured sensors/);assert.equal(h.shadowRoot.querySelector('[role=alert]'),null);assert.equal(attempts,0);
  assert.equal(button(h,'Setting %').getAttribute('aria-pressed'),'true');
  button(h,'CO₂').click();await h.updateComplete;await new Promise(r=>setTimeout(r,0));await h.updateComplete;
  assert.equal(button(h,'CO₂').getAttribute('aria-pressed'),'true');assert.equal(button(h,'Setting %').getAttribute('aria-pressed'),'false');
  const failed=h.shadowRoot.querySelector('[role=alert]');assert.equal(failed.dataset.tone,'error');assert.match(failed.textContent,/Could not load history/);
  button(h,'Try again').click();await new Promise(r=>setTimeout(r,0));await h.updateComplete;assert.equal(attempts,2);
  h.remove();delete window.loadCardHelpers;
});
test('curve errors use the shared notice and the profile is one choice of two',async()=>{
  const{card,calls}=curveFixture();card.hass.states['sensor.test'].attributes.home_humidity=null;const c=await editor(card);
  assert.equal(button(c,'Edit home curve').getAttribute('aria-checked'),'true');assert.equal(button(c,'Edit away curve').getAttribute('aria-checked'),'false');
  assert.equal(c.shadowRoot.querySelector('[role=radiogroup]').getAttribute('aria-label'),'Occupancy curve');
  assert.match(c.shadowRoot.querySelector('.curve-context b.family-unavailable').textContent,/Unavailable/);
  const save=card.hass.callService;card.hass.callService=async()=>{throw Error('Offline')};button(c,'Add point').click();await settled(card,c);
  const error=c.shadowRoot.querySelector('.family-notice[data-tone=error]');assert.equal(error.getAttribute('role'),'alert');
  assert.deepEqual([...error.querySelectorAll('button')].map(b=>b.textContent.trim()),['Try again','Reload shared curve']);
  card.hass.callService=save;button(c,'Try again').click();await settled(card,c);
  assert.equal(calls.at(-1)[1],'set_response_curve');assert.equal(c.shadowRoot.querySelector('.family-notice'),null);card.remove();
});
const discFirst=tile=>tile.querySelector('.family-device-layout').firstElementChild.classList.contains('family-device-disc');
test('one tile shape in one grid: six readings, then boost and the two pages',async()=>{
  const{card}=fixture();telemetry(card);const a=card.hass.states['sensor.test'].attributes;
  Object.assign(a,{outdoor_temperature:8,supply_temperature:18.4,extract_temperature:21});await card.updateComplete;
  const grids=[...card.shadowRoot.querySelectorAll('.family-tile-grid')];
  assert.deepEqual(grids.map(g=>[...g.querySelectorAll('.family-device-face')].map(t=>(t.querySelector('.family-device-name.short')??t.querySelector('.family-device-name')).textContent)),
    [['Home','Shower','CO₂ ppm','Outside','Supply air','Extract air'],['Boost','History','Details']]);
  const tiles=grids.flatMap(g=>[...g.querySelectorAll('.family-device-face')]);
  assert.ok(tiles.every(discFirst));
  // The rating that was a dot tints the disc, and is said in words.
  assert.deepEqual(tiles.slice(0,4).map(t=>t.querySelector('.family-device-disc').dataset.tone),['success','warning','warning',undefined]);
  assert.match(tiles[1].querySelector('.family-visually-hidden').textContent,/Watch/);
  const hero=card.shadowRoot.querySelector('.hero');
  assert.ok(hero.querySelector('.hero-reading').firstElementChild.matches('.airflow.family-device-disc.large.on'));
  // A command does not belong in a navigation landmark.
  assert.equal(card.shadowRoot.querySelector('nav'),null);
  assert.equal(grids[1].getAttribute('role'),'group');assert.equal(grids[1].getAttribute('aria-label'),'Boost, history and details');
  assert.deepEqual([...grids[1].querySelectorAll('button')].map(b=>[b.dataset.action??b.dataset.nav,b.getAttribute('aria-haspopup')]),[['boost',null],['history','dialog'],['details','dialog']]);
  assert.equal(hero.querySelector('.family-action'),null);
  // The header stands on the shell; its disc is lit while the fan runs.
  const header=card.shadowRoot.querySelector('.root > .family-header');
  assert.ok(header.querySelector('.family-brand').classList.contains('on'));
  telemetry(card,{supply_fan_rpm:0,extract_fan_rpm:0});await card.updateComplete;
  assert.equal(header.querySelector('.family-brand').classList.contains('on'),false);card.remove();
});
test('a running boost lights its tile, counts down without new readings and ends on a press',async(t)=>{
  t.mock.timers.enable({apis:['setTimeout','Date'],now:Date.UTC(2026,0,5,12)});
  const{card,calls}=fixture();const a=card.hass.states['sensor.test'].attributes;a.boost_until=Date.now()/1000+12.5*60;
  await card.updateComplete;const tile=()=>card.shadowRoot.querySelector('[data-action=boost]');
  assert.ok(tile().classList.contains('on'));assert.ok(tile().querySelector('.family-device-disc.on'));
  assert.ok(tile().parentElement.querySelector('.glow-under .glow-overlay'));
  assert.equal(tile().querySelector('.family-device-state').textContent.trim(),'13 min left');
  assert.match(tile().getAttribute('aria-label'),/^End boost · 13 min left, until \d/);
  t.mock.timers.tick(31000);await card.updateComplete;
  assert.equal(tile().querySelector('.family-device-state').textContent.trim(),'12 min left');
  tile().click();await card.updateComplete;assert.deepEqual(calls,[['button','press',{entity_id:'button.cancel'}]]);
  t.mock.timers.tick(12*60000);await card.updateComplete;
  assert.equal(tile().querySelector('.family-device-state').textContent.trim(),'Ending…');
  a.boost_until=null;card.hass={...card.hass};await card.updateComplete;
  assert.equal(tile().classList.contains('on'),false);assert.equal(tile().getAttribute('aria-label'),'Boost · 15 min');card.remove();
});
test('every row of a settings page has its disc on the left, and a label still focuses its field',async()=>{
  const{card}=curveFixture();await card.updateComplete;button(card,'Settings').click();await card.updateComplete;
  const curves=card.shadowRoot.querySelector('vallox-response-curves');await curves.updateComplete;
  const rows=[...curves.shadowRoot.querySelectorAll('.family-row'),...card.shadowRoot.querySelectorAll('.settings-overview .family-row')];
  assert.deepEqual(rows.map(r=>r.querySelector('strong').textContent),['Home humidity','Shower humidity','Shower rise','CO₂','Airflow','Native controls']);
  assert.ok(rows.every(r=>r.firstElementChild.classList.contains('family-row-disc')));
  button(card,'Airflow').click();await card.updateComplete;
  const field=card.shadowRoot.querySelector('.family-group .setting-field .family-control-row');
  // The disc and the name are the label, so a tap on either reaches the field.
  const label=field.querySelector('label');
  assert.ok(label.firstElementChild.classList.contains('family-row-disc'));assert.equal(label.textContent.trim(),'Home speed');
  assert.equal(label.getAttribute('for'),field.querySelector('input').id);card.remove();
});
const heroLit=card=>[card.shadowRoot.querySelector('.hero').classList.contains('on'),!!card.shadowRoot.querySelector('.hero').parentElement.querySelector('.glow-overlay')];
test('the main tile is lit only while its setting is known, and says a missing one with the alert disc',async()=>{
  const{card}=fixture();card.hass.states['switch.renamed_auto'].state='on';
  card.hass.states['sensor.test'].attributes.boost_until=Date.now()/1000+600;await card.updateComplete;
  const disc=()=>card.shadowRoot.querySelector('.hero .family-device-disc');
  assert.deepEqual(heroLit(card),[true,true]);assert.equal(disc().querySelector('ha-icon').getAttribute('icon'),'mdi:fan');
  for(const state of ['unavailable','unknown']){
    card.hass.states['fan.native'].state=state;card.hass={...card.hass};await card.updateComplete;
    assert.deepEqual(heroLit(card),[false,false]);
    assert.ok(disc().classList.contains('unavailable'));assert.equal(disc().classList.contains('on'),false);
    assert.equal(disc().querySelector('ha-icon').getAttribute('icon'),'mdi:alert-circle-outline');
  }
  // The boost of the controller runs on, and its own tile says so.
  assert.ok(card.shadowRoot.querySelector('[data-action=boost]').classList.contains('on'));
  card.hass.states['fan.native'].state='on';card.hass.states['sensor.test'].state='unavailable';card.hass={...card.hass};await card.updateComplete;
  assert.deepEqual(heroLit(card),[false,false]);assert.equal(disc().classList.contains('unavailable'),false);card.remove();
});
test('from 1,000 on the unit is in the short label, so a tile in a third of a phone keeps its height',async()=>{
  const{card}=fixture();await card.updateComplete;
  const co2=()=>card.shadowRoot.querySelectorAll('.family-tile-grid .family-device-face')[2];
  assert.equal(co2().querySelector('.family-device-name.short').textContent,'CO₂ ppm');assert.equal(co2().querySelector('.family-device-name.full').textContent,'CO₂');
  assert.ok(co2().classList.contains('long-value'));assert.equal(co2().querySelector('.family-device-value').textContent,'1,200ppm');
  card.hass.states['sensor.test'].attributes.co2=980;card.hass={...card.hass};await card.updateComplete;
  assert.equal(co2().querySelector('.family-device-name.short'),null);assert.equal(co2().classList.contains('long-value'),false);
  assert.equal(co2().querySelector('.family-device-value').textContent,'980ppm');card.remove();
});
test('the humidity tiles have one-word labels and full accessible names',async()=>{
  const{card}=fixture();const a=card.hass.states['sensor.test'].attributes;
  a.entities.home_humidity='sensor.home';a.bindings.shower_humidity_entity='sensor.shower';
  card.hass.states['sensor.home']={state:'50',attributes:{}};card.hass.states['sensor.shower']={state:'64',attributes:{}};await card.updateComplete;
  const tiles=[...card.shadowRoot.querySelectorAll('.family-tile-grid .family-device-face')].slice(0,2);
  assert.deepEqual(tiles.map(t=>t.querySelector('.family-device-name').textContent),['Home','Shower']);
  assert.deepEqual(tiles.map(t=>t.getAttribute('aria-label')),['Home humidity: 50 %; In range. Open details','Shower humidity: 64 %; Watch. Open details']);
  assert.ok(tiles.every(t=>!t.querySelector('.family-visually-hidden')));card.remove();
});
test('a running post-heater has the colour of heat',async()=>{
  const{card}=fixture();telemetry(card,{post_heater_active:true});await card.updateComplete;
  const lit=card.shadowRoot.querySelectorAll('.family-telemetry-cell.on');assert.equal(lit.length,1);assert.ok(lit[0].classList.contains('heat'));card.remove();
});
test('an error stays with its setting, and no notice stands in a dialog footer',async()=>{
  const{card}=fixture();Object.assign(card.hass.states,{'number.away':{state:'10',attributes:{friendly_name:'Away speed',min:10,max:100,step:1,unit_of_measurement:'%'}}});
  card.hass.states['sensor.test'].attributes.entities.away_speed='number.away';
  const input=await settingGroup(card);const fields=()=>[...card.shadowRoot.querySelectorAll('.setting-field')];
  assert.equal(fields().length,2);assert.equal(fields()[0].closest('.family-group'),fields()[1].closest('.family-group'));
  typeNumber(input,'500');await card.updateComplete;button(card,'Save Home speed').click();await card.updateComplete;
  assert.match(fields()[0].querySelector('[role=alert]').textContent,/Enter a value from 10 to 100/);assert.equal(fields()[1].querySelector('[role=alert]'),null);
  assert.equal(card.shadowRoot.querySelector('.family-dialog-footer'),null);
  // The card behind the dialog does not repeat it, and it goes with the draft.
  assert.equal(card.shadowRoot.querySelectorAll('[role=alert]').length,1);
  card.shadowRoot.querySelector('dialog [aria-label=Back]').click();await card.updateComplete;button(card,'Discard changes').click();await card.updateComplete;
  button(card,'Airflow').click();await card.updateComplete;assert.equal(card.shadowRoot.querySelector('[role=alert]'),null);
  // While Home Assistant confirms, the setting itself says so.
  const again=card.shadowRoot.querySelector('input');typeNumber(again,'35');await card.updateComplete;button(card,'Save Home speed').click();await new Promise(r=>setTimeout(r,0));await card.updateComplete;
  assert.match(fields()[0].querySelector('[role=status]').textContent,/Waiting for Home Assistant/);assert.equal(fields()[1].querySelector('[role=status]'),null);assert.equal(card.shadowRoot.querySelector('.family-dialog-footer'),null);card.remove();
});
test('details are plain facts with words for raw states, then a note and the decisions',async()=>{
  const{card}=fixture();const a=card.hass.states['sensor.test'].attributes;Object.assign(a,{profile:'home',cell_state:'heat_recovery'});
  a.bindings.filter_entity='sensor.filter';card.hass.states['sensor.filter']={state:'2027-03-14T09:00:00+00:00',attributes:{}};await card.updateComplete;
  button(card,'Details').click();await card.updateComplete;
  const page=card.shadowRoot.querySelector('.modal-content');
  assert.deepEqual([...page.children].map(e=>e.classList[0]),['family-surface','family-hint','family-disclosure']);
  assert.ok(page.lastElementChild.classList.contains('family-surface'));
  const fact=name=>[...page.querySelectorAll('.family-facts .family-fact')].find(f=>f.querySelector('.family-fact-label').textContent===name);
  assert.equal(fact('Native profile').querySelector('strong').textContent,'Home');assert.equal(fact('Heat recovery').querySelector('strong').textContent,'Heat recovery');
  assert.match(fact('Filter service').querySelector('strong').textContent,/Mar 14, 2027/);
  assert.equal(fact('Fan speed setting').getAttribute('aria-label'),'Fan speed setting: 36%. Open details');
  card.hass.states['sensor.filter'].state='unavailable';card.hass={...card.hass};await card.updateComplete;
  assert.equal(fact('Filter service').querySelector('strong.family-unavailable').textContent,'Unavailable');card.remove();
});
test('the curve editor selects a point with a pill and compares with the family checkbox',async()=>{
  const{card,calls}=curveFixture();const c=await editor(card);
  const pills=()=>[...c.shadowRoot.querySelectorAll('.point-strip .family-toggle')];
  assert.deepEqual(pills().map(p=>[p.textContent.trim(),p.getAttribute('aria-label'),p.getAttribute('aria-pressed')]),[['56% → 30%','Select point 1','true'],['66% → 80%','Select point 2','false']]);
  pills()[1].click();await c.updateComplete;assert.equal(pills()[1].getAttribute('aria-pressed'),'true');
  assert.equal(c.shadowRoot.querySelector('input[aria-label="Point input"]').value,'66');
  const compare=c.shadowRoot.querySelector('.family-check input');assert.equal(c.shadowRoot.querySelector('.line.other'),null);
  compare.checked=true;compare.dispatchEvent(new Event('change'));await c.updateComplete;assert.ok(c.shadowRoot.querySelector('.line.other'));
  assert.deepEqual(calls,[]);card.remove();
});
test('a setting is one line with its unit in the field, and Save shows only for a changed value',async()=>{
  const{card,calls}=fixture();Object.assign(card.hass.states,{'number.away':{state:'10',attributes:{friendly_name:'Away speed',min:10,max:100,step:1,unit_of_measurement:'%'}}});
  card.hass.states['sensor.test'].attributes.entities.away_speed='number.away';
  const input=await settingGroup(card);const fields=()=>[...card.shadowRoot.querySelectorAll('.setting-field')];const saves=()=>fields().map(f=>!!f.querySelector('.family-action'));
  const unit=input.parentElement;assert.ok(unit.classList.contains('family-unit-field'));assert.equal(unit.lastElementChild.textContent,'%');
  // The field is the only control at the end of its row.
  assert.ok(unit.parentElement.matches('.family-control-end'));assert.equal(unit.parentElement.children.length,1);
  assert.deepEqual(saves(),[false,false]);
  input.focus();typeNumber(input,'35');await card.updateComplete;
  assert.deepEqual(saves(),[true,false]);assert.match(fields()[0].querySelector('[role=status]').textContent,/Not saved yet/);
  // It appears under the row: the same field keeps the focus and the draft.
  assert.ok(card.shadowRoot.activeElement===input);assert.equal(input.value,'35');assert.equal(unit.parentElement.children.length,1);
  typeNumber(input,'30');await card.updateComplete;assert.deepEqual(saves(),[false,false]);
  // Enter saves; when Home Assistant has the value, Save goes and the keyboard is still at the field.
  typeNumber(input,'35');await card.updateComplete;const press=()=>input.dispatchEvent(new window.KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));press();
  await new Promise(r=>setTimeout(r,0));await card.updateComplete;assert.deepEqual(calls,[['number','set_value',{entity_id:'number.speed',value:35}]]);
  input.blur();card.hass.states['number.speed'].state='35';card.hass={...card.hass};await card.updateComplete;await new Promise(r=>setTimeout(r,0));await card.updateComplete;
  assert.deepEqual(saves(),[false,false]);assert.ok(card.shadowRoot.activeElement===input);card.remove();
});
test('a changed setting offers Save also while it cannot be saved, and says why',async()=>{
  const{card,calls}=fixture();const input=await settingGroup(card);typeNumber(input,'35');await card.updateComplete;
  card.hass.states['number.speed'].state='unavailable';card.hass={...card.hass};await card.updateComplete;
  const field=card.shadowRoot.querySelector('.setting-field');
  assert.equal(button(card,'Save Home speed').disabled,true);assert.match(field.textContent,/This setting is unavailable/);
  card.hass.states['number.speed'].state='40';card.hass={...card.hass};await card.updateComplete;
  assert.equal(button(card,'Save Home speed').disabled,true);assert.match(field.textContent,/Changed elsewhere: 40/);assert.equal(input.value,'35');
  assert.deepEqual(calls,[]);card.remove();
});
test('the top of Settings is a section title, one choice and the curves, with the rest in the note',async()=>{
  const{card}=curveFixture();await card.updateComplete;button(card,'Settings').click();await card.updateComplete;
  const c=card.shadowRoot.querySelector('vallox-response-curves');await c.updateComplete;
  const page=c.shadowRoot.querySelector('.curve-overview');
  assert.deepEqual([...page.children].map(e=>e.classList[0]),['family-section-title','family-segmented','curve-list','family-hint']);
  assert.equal(page.firstElementChild.textContent,'Response curves');
  const note=()=>page.querySelector('.family-hint').textContent.replace(/\s+/g,' ');
  assert.match(note(),/Home curves request 30–80% fan\./);assert.match(note(),/shared and save automatically/);
  button(c,'Edit away curve').click();await c.updateComplete;
  assert.equal(button(c,'Edit away curve').getAttribute('aria-checked'),'true');assert.match(note(),/Away curves request 10–80% fan\./);card.remove();
});
test('a failed sensor with a red tile is named in the notice, and any other input keeps its row',async()=>{
  const{card}=fixture();const a=card.hass.states['sensor.test'].attributes;
  Object.assign(a.bindings,{shower_humidity_entity:'sensor.shower',co2_entity:'sensor.co2'});
  Object.assign(a,{degraded:true,shower_humidity:null,co2:null,input_issues:[{entity_id:'sensor.shower',name:'Bathroom humidity',reason:'Unavailable'},{entity_id:'sensor.co2',name:'Hall CO₂',reason:'No update for 42 min'},{entity_id:'sensor.bedroom',name:'Bedroom humidity',reason:'Unavailable'}]});
  await card.updateComplete;
  const notice=card.shadowRoot.querySelector('.family-notice');
  assert.match(notice.textContent.replace(/\s+/g,' '),/Bathroom humidity: Unavailable\s*Hall CO₂: No update for 42 min/);
  // The minutes change with every refresh and are not announced each time.
  assert.ok(notice.querySelector('[aria-live=off]').textContent.includes('42 min'));
  const rows=[...card.shadowRoot.querySelectorAll('.input-issues .family-row')];
  assert.deepEqual(rows.map(r=>r.querySelector('strong').textContent),['Bedroom humidity']);
  // Every one of them still opens in Home Assistant, the first two from their red tiles.
  const opened=[];card.addEventListener('hass-more-info',e=>opened.push(e.detail.entityId));
  const tiles=[...card.shadowRoot.querySelectorAll('.family-tile-grid button.family-device-face')].filter(t=>t.querySelector('.family-device-disc.unavailable'));
  for(const element of [...tiles,...rows])element.click();
  assert.deepEqual(opened,['sensor.shower','sensor.co2','sensor.bedroom']);
  // An input that failed while its tile still has a value stays a row.
  a.co2=900;card.hass={...card.hass};await card.updateComplete;
  assert.deepEqual([...card.shadowRoot.querySelectorAll('.input-issues strong')].map(e=>e.textContent),['Hall CO₂','Bedroom humidity']);card.remove();
});

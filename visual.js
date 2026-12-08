// Original schematic movement guides; not video recordings or clinical anatomy.
const guides={
'Dumbbell bench press':['Chest, triceps, front shoulders','Lie on bench, feet planted. Lower dumbbells beside chest with wrists above elbows; press up smoothly.','Avoid flared elbows and bouncing.','press'],
'Incline press':['Upper chest, triceps','Set bench to a modest incline. Lower weights toward upper chest; press upward.','Avoid excessive arching.','press'],
'Shoulder press':['Deltoids, triceps','Brace trunk; start weights at shoulder height and press overhead.','Avoid leaning backward.','overhead'],
'Lateral raises':['Side deltoids','Raise arms out to shoulder height with soft elbows; lower slowly.','Avoid swinging or shrugging.','raise'],
'Triceps pushdown':['Triceps','Keep elbows near ribs; straighten elbows against cable, then return slowly.','Avoid moving upper arms.','curl'],
'Lat pulldown':['Lats, biceps','Sit securely; pull bar toward upper chest and return overhead.','Do not pull behind neck.','overhead'],
'Cable row':['Mid-back, lats','Sit tall; pull handle toward ribs and extend arms slowly.','Avoid rocking torso.','row'],
'Single-arm row':['Lats, mid-back','Support yourself on bench; pull elbow toward hip, then lower.','Avoid twisting trunk.','row'],
'Face pulls':['Rear deltoids, upper back','Pull rope toward face with elbows out; return slowly.','Avoid arching back.','row'],
'Biceps curls':['Biceps','Keep elbows at sides; curl weights up and lower slowly.','Avoid swinging.','curl'],
'Hammer curls':['Biceps, brachialis','Curl with palms facing each other; keep elbows still.','Avoid wrist bending.','curl'],
'Goblet squat':['Quads, glutes','Hold weight at chest; sit down between hips, then stand.','Keep knees tracking toes.','squat'],
'Squat':['Quads, glutes','Brace; bend hips and knees to comfortable depth, then stand.','Avoid heels lifting.','squat'],
'Romanian deadlift':['Hamstrings, glutes','Soft knees; hinge hips back with weights close to legs; stand tall.','Avoid rounding back.','hinge'],
'Leg press':['Quads, glutes','Set feet on platform; bend knees within comfortable range, then press.','Avoid locking knees or lifting pelvis.','leg'],
'Leg curl':['Hamstrings','Align knee with machine pivot; curl pad and return slowly.','Avoid lifting hips.','leg'],
'Leg extension':['Quads','Align knees with pivot; straighten knees smoothly and lower.','Avoid jerking the load.','leg'],
'Calf raises':['Calves','Rise onto balls of feet, pause, lower slowly.','Avoid bouncing.','calf'],
'Chest press':['Chest, triceps','Adjust seat so handles align with chest; press forward and return.','Avoid shrugging.','press'],
'Plank':['Core','Support on forearms and toes; maintain straight trunk and breathe.','Avoid sagging hips.','plank'],
'Dead bugs':['Core','Lie on back; slowly extend opposite arm and leg, then alternate.','Keep lower back controlled.','core'],
'Reverse crunch':['Abdominals','Lie on back; draw knees toward chest by curling pelvis, then lower.','Avoid swinging legs.','core'],
'Woodchoppers':['Obliques','Use light cable resistance; rotate through comfortable range with control.','Avoid wrenching lower back.','row'],
'Cycle':['Quads, aerobic system','Adjust seat; pedal smoothly at comfortable resistance.','Avoid excessive knee bend.','walk'],
'Stretching':['Mobility','Move gently into a comfortable stretch and breathe.','Do not force or bounce.','static']};
function exerciseVisual(name){let g=guides[name]||['Legs, aerobic system','Walk at a comfortable pace, maintaining upright posture.','Reduce intensity if uncomfortable.','walk'];return `<details class="guide"><summary>Movement & muscle guide</summary><p><strong>Target muscles:</strong> ${g[0]}</p><p>${g[1]}</p><p class="muted">Common mistake: ${g[2]}</p><p><a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/results?search_query=${encodeURIComponent(name+' proper form exercise tutorial')}">Find exercise video (internet required)</a></p><small>Video search results are external and not individually verified.</small></details>`}
function mealVisual(d,ids){return ids.map(i=>{let k=`${selected}-${d}-${i}`,p=s.photos?.[k];return `<div class="mealvisual">${p&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(p)?`<img alt="Your meal photo" src="${p}">`:`<div class="photoempty">${esc(plan[d][i].name)}<br><small>Add your meal photo</small></div>`}<label>Choose photo<input type="file" accept="image/*" onchange="addPhoto('${k}',this.files[0])"></label>${p?`<button onclick="removePhoto('${k}')">Remove photo</button>`:''}</div>`}).join('')}
async function addPhoto(k,f){if(!f)return;try{let url=URL.createObjectURL(f),im=new Image();try{im.src=url;await im.decode();let c=document.createElement('canvas'),r=Math.min(1,640/Math.max(im.width,im.height));c.width=Math.max(1,Math.round(im.width*r));c.height=Math.max(1,Math.round(im.height*r));c.getContext('2d').drawImage(im,0,0,c.width,c.height);let old=s.photos?.[k];s.photos??={};s.photos[k]=c.toDataURL('image/jpeg',.65);try{localStorage.setItem('project65-v1',JSON.stringify(s))}catch(e){if(old)s.photos[k]=old;else delete s.photos[k];throw e}render()}finally{URL.revokeObjectURL(url)}}catch(e){alert('Photo could not be saved. Try a smaller JPEG or export a backup and remove older photos.')}}
function removePhoto(k){if(s.photos)delete s.photos[k];save();render()}

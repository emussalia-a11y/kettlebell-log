// Exercise library and starting routines. Video titles and channels were checked against YouTube.
const EXERCISES = [
  {id:'goblet-squat',name:'Goblet squat',eq:'kb',muscles:['Legs','Glutes'],side:false,video:'2iIKil6wK1E',channel:'StrongFirst',cues:['Hold the bell by the horns, close to your chest.','Sit between your hips with your heels down and knees tracking over your toes.','Lower for 3 seconds, then stand up without rushing.']},
  {id:'kb-deadlift',name:'Kettlebell deadlift',eq:'kb',muscles:['Glutes','Legs'],side:false,video:'bej53DFL4WQ',channel:'StrongFirst',cues:['Stand with the bell between your ankles.','Push your hips back and keep your spine long.','Drive the floor away and finish tall, without leaning back.']},
  {id:'swing',name:'Two-hand swing',eq:'kb',muscles:['Glutes','Legs'],side:false,video:'PAhDt_0PjP4',channel:'StrongFirst',cues:['Hinge at the hips. It is not a squat.','Hike the bell back, then snap your hips to send it forward.','Your arms only guide the bell. Stop the set when the snap fades.']},
  {id:'one-arm-swing',name:'One-arm swing',eq:'kb',muscles:['Glutes','Legs','Core'],side:true,video:'BXrXhyudA80',channel:'Pavel Tsatsouline, on Strong And Fit',cues:['Own the two-hand swing first.','Keep your shoulders square as the bell tries to twist you.','Keep the working shoulder packed down.']},
  {id:'one-arm-press',name:'One-arm press',eq:'kb',muscles:['Shoulders','Arms'],side:true,video:'nJ3iAT3UP3k',channel:'Pavel Tsatsouline, on StrongFirst',cues:['Start in the rack with a straight wrist.','Squeeze your glutes and brace before you press.','Finish with your elbow locked and your shoulder away from your ear.']},
  {id:'split-squat',name:'Split squat',eq:'kb',muscles:['Legs','Glutes'],side:true,video:'fAoRtrGNjJc',channel:'OPEX Fitness',cues:['Take a long stance, feet hip-width apart.','Drop your back knee straight toward the floor.','Push through the whole front foot.']},
  {id:'single-leg-rdl',name:'Single-leg Romanian deadlift',eq:'kb',muscles:['Glutes','Legs'],side:true,video:'-w3gokw_s7w',channel:'OPEX Fitness',cues:['Keep a soft bend in the standing knee.','Send your free leg back as your chest comes down.','Keep both hips facing the floor.']},
  {id:'prying-squat',name:'Prying goblet squat',eq:'kb',muscles:['Legs'],side:false,video:'TcXOrjCAyPg',channel:'StrongFirst',cues:['A warm-up, so keep it light.','Sit at the bottom and gently push your knees out with your elbows.','Stay tall and keep breathing.']},
  {id:'get-up',name:'Turkish get-up',eq:'kb',muscles:['Core','Shoulders'],side:true,video:'crwMIeoBNiI',channel:'StrongFirst',cues:['Learn it with no weight first.','Keep the wrist straight and the elbow locked.','Pause at each position before moving on.']},
  {id:'clean',name:'Kettlebell clean',eq:'kb',muscles:['Glutes','Back'],side:true,video:'5kR3mhJYvFw',channel:'StrongFirst',cues:['Start it like a swing.','Keep the bell close to your body.','Let it roll around your forearm instead of crashing onto it.']},
  {id:'snatch',name:'Kettlebell snatch',eq:'kb',muscles:['Glutes','Shoulders'],side:true,video:'y12D2GApeO0',channel:'OPEX Fitness',cues:['Get solid at swings, cleans and presses first.','Drive with your hips and keep the bell close.','Punch your hand through at the top.']},
  {id:'cable-row',name:'Cable row',eq:'cable',muscles:['Back','Arms'],side:false,video:'4ZbqM_gcgAI',channel:'OPEX Fitness',cues:['Sit tall with your ribs down.','Pull your elbows back toward your hips.','Let your shoulders reach forward under control.']},
  {id:'lat-pulldown',name:'Lat pulldown',eq:'cable',muscles:['Back','Arms'],side:false,video:'PEv0gTcMY3g',channel:'OPEX Fitness',cues:['Lean back only slightly.','Drive your elbows down and bring the bar to your upper chest.','Control the way up to a full stretch.']},
  {id:'cable-chest-press',name:'Cable chest press',eq:'cable',muscles:['Chest','Arms'],side:false,video:'wvQCsEBkEZ8',channel:'OPEX Fitness',cues:['Use a staggered stance and brace.','Press forward without shrugging.','Return slowly until you feel your chest stretch.']},
  {id:'pallof-press',name:'Pallof press',eq:'cable',muscles:['Core'],side:true,video:'syYBcVbEAFk',channel:'OPEX Fitness',cues:['Stand side-on to the cable at chest height.','Press straight out and do not let it turn you.','Breathe out as your arms extend.']},
  {id:'cable-curl',name:'Cable curl',eq:'cable',muscles:['Arms'],side:false,video:'h9DPY5pCaGA',channel:'OPEX Fitness',cues:['Keep your elbows by your sides.','Curl without swinging your body.','Lower all the way down.']},
  {id:'triceps-pressdown',name:'Triceps pressdown',eq:'cable',muscles:['Arms'],side:false,video:'e0g_ZbWlWRI',channel:'Catalyst Athletics',cues:['Pin your elbows to your sides.','Press down until your arms are straight.','Come up slowly without moving your shoulders.']},
  {id:'push-up',name:'Push-up',eq:'body',muscles:['Chest','Arms'],side:false,video:'Ql8PKKsDE70',channel:'OPEX Fitness',cues:['Make one straight line from head to heels.','Keep your elbows at about 45 degrees.','Raise your hands on a bench if you cannot reach the range.']}
];
// Specific muscles for the exercises above, used by search and filters.
const FINE = {'goblet-squat':'Quads,Glutes','kb-deadlift':'Glutes,Hamstrings,Lower back',swing:'Glutes,Hamstrings','one-arm-swing':'Glutes,Hamstrings,Abs','one-arm-press':'Shoulders,Triceps','split-squat':'Quads,Glutes','single-leg-rdl':'Hamstrings,Glutes','prying-squat':'Quads,Adductors','get-up':'Abs,Shoulders,Glutes',clean:'Glutes,Hamstrings,Traps',snatch:'Glutes,Hamstrings,Shoulders','cable-row':'Upper back,Lats,Biceps','lat-pulldown':'Lats,Biceps','cable-chest-press':'Chest,Triceps','pallof-press':'Abs','cable-curl':'Biceps','triceps-pressdown':'Triceps','push-up':'Chest,Triceps'};
// Exercises people mostly use to warm up. They start with the warm-up tag when added, and the person or Claude can change it.
const WARM = new Set('prying-squat,x-90-90-hip-rolls,x-ankle-cars,x-ankle-circle,x-arm-circle,x-band-pass-through,x-band-pull-apart,x-band-wall-slide,x-butt-kick,x-cat-cow,x-dynamic-adductor-stretch,x-dynamic-back-stretch,x-dynamic-chest-stretch,x-elbow-circle,x-fast-skipping,x-hand-to-hand-wrist-circle,x-high-knees,x-hip-cars,x-inchworm-no-push-up,x-inchworm-stretch,x-jumping-jacks,x-knee-cars,x-knee-circle,x-leg-swing,x-neck-cars,x-neck-circle,x-quadruped-hip-cars,x-quadruped-thoracic-rotation,x-quadruped-wrist-circle,x-runners-lunge-thoracic-rotation,x-scapular-cars,x-scapular-push-up,x-seated-thoracic-rotation,x-shoulder-cars,x-shoulder-circle,x-sidelying-90-90-thoracic-rotation'.split(','));
const ROUTINES = [
  {id:'a',name:'Day A',on:true,items:[
    {ex:'goblet-squat',sets:3,min:10,max:20,rest:120,note:'3 seconds down'},
    {ex:'cable-row',sets:3,min:8,max:12,rest:120,note:''},
    {ex:'push-up',sets:3,min:8,max:15,rest:120,note:'Or swap for cable chest press'},
    {ex:'single-leg-rdl',sets:3,min:8,max:12,rest:120,note:''},
    {ex:'pallof-press',sets:2,min:10,max:10,rest:75,note:''}]},
  {id:'b',name:'Day B',on:true,items:[
    {ex:'kb-deadlift',sets:3,min:10,max:10,rest:120,note:''},
    {ex:'split-squat',sets:3,min:8,max:15,rest:120,note:''},
    {ex:'lat-pulldown',sets:3,min:8,max:12,rest:120,note:''},
    {ex:'one-arm-press',sets:3,min:6,max:12,rest:120,note:''},
    {ex:'cable-curl',sets:2,min:10,max:15,rest:75,note:''},
    {ex:'triceps-pressdown',sets:2,min:10,max:15,rest:75,note:''}]}
];
const SOURCES = [
  ['Muscle','Growth looks similar across loads when sets are hard. Heavy loads win for strength.','Med Sci Sports Exerc, 2021','https://pubmed.ncbi.nlm.nih.gov/33433148/'],
  ['Frequency','Guidance favors training each major muscle group at least twice a week.','ACSM, 2026','https://acsm.org/resistance-training-guidelines-update-2026/']
];

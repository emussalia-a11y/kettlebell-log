// Exercise library. Built from Free Exercise DB (public domain) and the public exercise videos of the channels below.
// Each line: name|equipment|muscles|flags|video|channel. See app.js for how it is read.
const CHANNELS=["My PT Hub", "Bodybuilding.com", "[P]rehab", "OPEX Fitness", "StrongFirst", "AskDoctorJo", "Rehab My Patient", "Catalyst Athletics", "Testosterone Nation", "Functional Bodybuilding", "Renaissance Periodization", "The Active Life", "OriGym", "LIVESTRONG", "NASM", "elitefts", "Girls Gone Strong", "Nuffield Health", "Mark Wildman", "Onnit", "Scott Herman Fitness", "Buff Dudes", "CrossFit", "Colossus Fitness", "Howcast", "PureGym", "FitnessBlender", "Eric Cressey", "American Council on Exercise"];
const LIBRARY=`1.25-rep calf raise|body|e||SNVrKTNIutk|3
3 point bird dog|body|3|l|iz2-6lqQU5k|3
3 point plank|body|9|s|VaVsoR9uswE|9
3 point plank weighted|other|9|s|B1RuxT2ysxA|9
3 way seated hip abduction|body|c||1wjsnN5YPL8|9
45 degree hyper oblique raise|body|9||mlC3RC-2p38|9
90 90 glute stretch|stretch|c|s|whJ7bfV2zVI|9
90 90 goblet good morning|db|bc3||6XO5yEWiums|9
90 90 hamstring stretch|stretch|be|s||
90 90 hip rolls|body|c||KGFGb0E98sk|9
Ab crunch machine|mach|9||JSBuaT1tHfM|1
Ab wheel rollout|body|9|p|4HZCJLM5wBk|3
Abduction side plank|body|c|ls|3Coh1JCXefc|3
Abmat sit-up|body|9||jdv29HxzU7g|3
Active assisted hamstring stretch|stretch|b|s|udHEzPwcJfU|5
Active bent arm hang|body|81|s|h7PnFlAH9FE|16
Active hang|body|16|s|thmWJ-Z749M|3
Active high lunge isometric|body|ac|ls|60kjFE2Lkjs|3
Active straight-leg raise|body|9||uZAea35BqP0|3
Adduction leg raise|body|dc||y20SM4UijCo|3
Adductor stretch|stretch|d|s|BzAVOa8sEPc|2
Air bike|body|9||9fQN2SzWWwg|3
Air runner|cardio|ac|m|w-WnpO4BAxk|3
Air squat|body|ac|p|iiKn5FiVUjI|3
Air squat into burpee|body|a59||3c6RBUi5zQk|3
Air squat to box|body|ac||VyarbKwmOeE|3
All fours quad stretch|stretch|a|s||
Alternate leg diagonal bound|body|acd|||
Alternating archer ring row|body|216||s1Cuq185q6Y|9
Alternating back rack forward lunge|bar|ac||uRSwAf9aVTU|9
Alternating bodyweight Russian step-up|body|ac||WcpqUE2Rl8o|9
Alternating box step-up|body|ac||bZqwpQVKAvg|9
Alternating cross body kettlebell Romanian deadlift|kb|bc3||gMD-LcpulFU|3
Alternating deficit drop lunge|body|ac||JhlbtxX7r40|9
Alternating deficit jump lunge|body|ac||VUVeH9hpDRk|9
Alternating double kettlebell split clean|kb|cb4||ZZQ020_J2vo|9
Alternating double kettlebell split snatch|kb|cb4||Nvj7lXxSLVw|9
Alternating dumbbell goblet forward lunge|db|ac||MjHkEW-AMQI|9
Alternating dumbbell hang split snatch|db|cb4||AL6kl2S-alY|9
Alternating dumbbell rack curtsy squat|db|ac||RJYAfqyWMNk|9
Alternating dumbbell squat clean|db|cb4||uudLnb0Hfdc|3
Alternating dumbbell suitcase curtsy squat|db|ac||SQHyEoZLd1o|9
Alternating dumbbell suitcase jump lunge|db|ac||Ajvkw4B2mig|9
Alternating dumbbell suitcase reverse lunge|db|ac||GaJgv23695g|9
Alternating dumbbell suitcase step-up|db|ac||biLRXOHCqOE|9
Alternating forward lunge bodyweight|body|ac||0RqJM6GM5bg|9
Alternating front rack forward lunge|db|ac||VcQq-o81Uw4|9
Alternating glute bridge floor press|bar|07||T7FXuE5JXKo|9
Alternating goblet Cossack squat|kb|dc||p8s9180mKNA|9
Alternating goblet curtsy squat|kb|ac||dj2zCtnlZEM|9
Alternating goblet kickstand squat|kb|ac||4oGE08vKe_Y|9
Alternating goblet pistol|kb|ac||WGCrIXBHteQ|9
Alternating goblet reverse lunge|kb|ac||Q8s5KVgRjsI|9
Alternating goblet step-up|kb|ac||dk4Aebe3qA0|9
Alternating half-kneeling dumbbell press|db|57||EOXZqhIUftU|9
Alternating kettlebell clean and jerk|kb|ac5||SaXA7GrvmIg|9
Alternating kettlebell goblet forward lunge|kb|ac||wkMhmQ5wVWY|9
Alternating kettlebell gorilla clean|kb|cb4||2y-9d2hwMEM|9
Alternating kettlebell push jerk|kb|57||4wXnxXq4hX4|9
Alternating kettlebell rack Cossack squat|kb|dc||LUTFik5l3tI|9
Alternating kettlebell rack drop lunge|kb|ac||3ybHB24oATM|9
Alternating kettlebell rack lunge|kb|ac||tfIHxzuxMKs|9
Alternating kettlebell rack reverse lunge|kb|ac||2EHr_Be768U|9
Alternating kettlebell snatch|kb|cb4||znPM-iw1Z04|3
Alternating kettlebell suitcase drop lunge|kb|ac||0jebbZhM-bI|9
Alternating kettlebell suitcase reverse lunge|kb|ac||fKLSi0r9Ay8|9
Alternating landmine rotational deadlift|bar|bc3||1qzxuOpSA9U|9
Alternating lunge box jump|body|ac||iaNaFH6baRk|9
Alternating lying leg raise|body|9||oeuKRVdhxXQ|7
Alternating oblique raise|body|9||eX6bFJw3LFY|9
Alternating pistol squat|body|ac||uqIMqZmyyH8|9
Alternating quadruped dumbbell row|db|216||8Qf_0Vs5Ovg|9
Alternating single-arm dumbbell power clean|db|cb4||eP-6COsyQM0|9
Alternating single-arm dumbbell split clean|db|cb4||PnB2wiExwzM|9
Alternating single-arm kettlebell swing|kb|cb4||Lwzk5mxbN7Y|3
Alternating single-leg toes to bar|body|9||Yk47QqV2g_c|9
Alternating single-leg V-up|body|9||-R9PtgTg0zs|9
Alternating split squat jump|body|bec||JQpHp2BOchE|9
Alternating split stance swing|kb|cb4||NYd56UUnjqI|9
Alternating squat with reach|body|ac||pO75j0KiaeE|9
Alternating suitcase drop lunge|db|ac||i9OD4SNrpI0|9
Alternating suitcase forward lunge|db|ac||fFNoyw1S21w|9
Alternating toes to bar|body|9||6JLO6vt9fEI|3
American kettlebell swing|kb|cb4||0kDjIyMUvQc|3
Anchored feet dumbbell weighted sit-up|db|9||WX7Ct2nnX0w|9
Anchored sit-up|body|9||CBL_WRQjvuY|3
Ankle CARs|stretch|e||ZiDzzEXTNes|3
Ankle circle|stretch|e||mzTQGYGI0Ng|5
Ankle on the knee stretch|stretch|c|s||
Anterior RNT goblet split squat|db|ac|l|8TK59Z8s-UQ|3
Anterior tibialis foam rolling|stretch|e|s||
Anterior tibialis stretch kneeling|stretch|e|s|wLnYZRHLhnY|5
Anterior tibialis stretch toe drag|stretch|e|s|TH4brtqVx0E|5
Anterior tibialis stretch with roll|stretch|e|s|sd88_N9H0FM|5
Anti-gravity press|bar|524||cVLKynh655o|0
Aqua jogging|cardio|abe|m||
Archer push-up|body|07||FcttBOkat5M|3
Archer push-up hold|body|07|s|jkTpOfp8ofQ|9
Archer ring push-up|body|07||3enK4NpI3Eo|3
Arm band push-up|band|07||_MovZysIlHQ|3
Arm bar rotation|kb|52||P78ppebjsB8|9
Arm bar stretch|kb|52|s|GhVevmxX8Ak|22
Arm circle|stretch|54||9pEYwmufn48|6
Arm swing|body|cb4||rSvpcTNMAAI|9
Arms band leg lowering|band|9||e5Wq9i13BPE|3
Arms overhead reverse lunge|body|ac|l|cwvQjgS4UFU|9
Arms overhead walking lunge|bar|ac||8Ec3e-B4y4k|9
Arnold press|db|57|p|y2Z56aTvx_M|7
Arnold z-press|db|57||Mfcsc910lkM|7
Around the world pull-up|body|16||9YZqQFtfcKo|1
Around the worlds|db|05|||
Arrested Russian step-up|body|3|l|gjPUkoZ5cR4|3
Arrested Superman|body|3||Pj5DNWZlWCI|3
Arrested Superman hold|body|3|s|N1tjiarjz4U|3
Assisted Cossack lunge|body|dc|l|c7zUivrhu_Y|9
Assisted deficit push-up|body|07||y_HcRXkIE2c|9
Assisted dip|mach|07||yZ83t4mrPrI|10
Assisted knee over toe squat|body|ac||a-9fp359b64|9
Assisted neutral-grip pull-up machine|mach|16||AC_InwiYLeo|3
Assisted Nordic curl|body|b||kFmFknKGCkI|9
Assisted pistol squat|body|ac|l|xWl2rJ2cOvk|16
Assisted pull-up machine|mach|16|p|ZAR5EiNq1rg|3
Assisted sit-up|body|9||q4ap_8wpaF8|22
Assisted skater squat|body|ac||DExb7UaAlbg|9
Assisted underhand pull-up|mach|16||L4ChTwrXTjc|10
Assisted wide-grip pull-up|mach|16||0tiC6RUZL8Y|10
Atlas stone trainer|other|368|||
Atlas stones|other|39d|||
Axle deadlift|bar|38c||TN3DHmd1Fe8|3
Axle farmer's carry|bar|849|s|FVZ9BX1ZGH4|7
B stance band hip thrust|bar|c|l|sMJ56LNGJYI|9
B stance dumbbell hip thrust|db|c|l|Uz1BsAKL9Wk|9
B stance hip thrust isometric|body|c|sl|zY84aDFyiQQ|9
Back elevated frog pump|body|c||SYdoWrwdpzM|16
Back extension|body|3||skXsFN8NfqU|7
Back extension hold|body|3|s|5im9HDTetn0|7
Back extension hold rotation|body|3|s|c3TY3z-Y2Nk|7
Back extension on stability ball|other|3||4-X4nRb9AMI|9
Back rack drop lunge|bar|ac|l|a8ak9JyHMqk|9
Back rack Poliquin step-up|bar|ac|l|obBVvX5fMfw|9
Back squat|bar|aec|p|j-KDHkRMer0|3
Back squat - jerk behind the neck|bar|57||ofZnuDURLYw|7
Back squat - push press behind the neck|bar|57||cPIqHFYqRQ4|7
Back squat - snatch push press|bar|cb4||uL8xlr7coY0|7
Back squat jump|bar|ac||NF8iXaH8i_E|7
Back to wall handstand hold|body|57|s|wOTGNNMEzvw|3
Backward drag|body|ae8|s|k7JsvdG9sSo|8
Backward farmer's carry|other|849|s|WQb0rvx_iZ8|7
Backward medicine ball throw|other|5||fU1O_5bfFXY|8
Backward weighted scapular circle|stretch|52||5EUhlzAk9Mg|9
Balance board|body|eba|||
Balance tap|body|9||gGs7sBPboTI|28
Band archer row|band|216||hYBNgVzvO6c|16
Band assisted bar dip|band|07||lYNJ292qeu8|9
Band assisted glute ham raise|band|c||FMKQLdzZ0FE|9
Band assisted jumping push-up|band|07||bbm9wUcrGf0|9
Band assisted mixed-grip pull-up|band|16||TXmwmF_0ZqM|9
Band assisted narrow-grip supinated pull-up|band|16||X6ObwTVWRig|9
Band assisted neutral-grip pull-up|band|16||axInSdr8Dw0|9
Band assisted Nordic curl|band|b||QYRDkYnrW5E|9
Band assisted pronated pull-up isometric|band|16|s|rHhxeoaujRk|9
Band assisted pull-up|band|198||m7uKlcByibk|9
Band assisted push-up|band|07||U_6r4ixssBI|9
Band assisted supinated pull-up|band|16||Ss6Y9HpCdL0|9
Band assisted wide-grip pull-up|band|16||bs5aeWGpmr0|9
Band barbell hip thrust|bar|c||B-hYTBAEF5I|3
Band barbell press|bar|57||_rBe__ciQ5I|9
Band behind the back stretch|stretch|50|s|6nTw1i_0Zj4|9
Band bench leg extension|band|ac||hp1EMaIlxdY|9
Band bent-over row|band|216||DgPGoJ7PM1k|9
Band bent-over row isometric|band|216|s|vnM3Gyc0Dbc|9
Band biceps curl|band|6||0hZboUNuogA|3
Band bridge pose|stretch|c|s|DC_vjbpddj8|9
Band chainsaw dumbbell row|db|216||VJ3Modye-44|9
Band chainsaw row|band|216||bPAz4gIfF9k|9
Band chest fly|band|07||18dLqMIPerM|9
Band chop|band|9||ivziZev2BzA|9
Band clamshell|band|c|l|InAOx0qA9EE|3
Band clean pull|bar|cb4||s_RKyqUFdX0|9
Band coil single-leg hinge knee raise|band|bc3|l|jpuWHAqiEcI|7
Band cross body shoulder stretch|stretch|52|s|hkdAemAoG-s|9
Band cross body triceps extension|band|7||sqodbed7H7s|9
Band cyclist squat|band|ac||ommwjBFjUZk|3
Band deficit push-up|band|07||BWD0Gw9rNqc|9
Band dip|band|07||uqIYk_sXHqU|9
Band donkey kickback|band|c||oZ87xNLf0eI|3
Band dumbbell bench press|db|07||rIsngj5rUcA|9
Band dumbbell bent-over row|db|216||16FO7SW4T-k|9
Band external rotation face pull|band|52||rNFCM9XgCho|9
Band external rotation press|band|52||v_-k7tAy45M|7
Band face pull|band|52||zt8EqEGoX6o|3
Band floor press|band|07||5hVBhkWW7K0|16
Band fly low to high|band|07||POOzv5VF6sI|9
Band front raise|band|5||TrobYertG9A|16
Band GHD hip extension|band|c||9BUk17cMLSg|3
Band glute bridge march|band|c||73sk_NHuif8|9
Band goblet squat|band|ac||g5-vKqXxM1Y|9
Band good morning|band|bc3||PWuRsRfnaFc|3
Band good morning pull through|band|bc3||asHOAGfTX2I|3
Band half-kneeling Pallof press|band|9|l|bQMCZO056Vs|3
Band hammer curl|band|68||PXmFD7vR3EY|3
Band hands elevated push-up|band|07||3ua8XMxQtgg|9
Band hip rotation|band|9||WQY6345vkaY|9
Band incline dumbbell bench press|db|07||k848O42GGnY|9
Band iso adduction squat|band|dc||5D4CEJ_7Uu8|7
Band jerk drive|band|57||qzlFJk5Dsw8|7
Band JM press|band|7||aW-75lxZbBQ|7
Band kettlebell chainsaw row|kb|216||wD8aFC7CojI|9
Band kettlebell chest press|kb|07||BynWa_JkWlg|9
Band kettlebell goblet squat|kb|ac||V-WgTVv4lXU|9
Band kettlebell pullover|kb|10||iSEK_6eKh-k|9
Band kickstand deadlift|bar|bc3|l|hX8lsBgZDPk|16
Band lat stretch|stretch|16|s|ZYaqLBRWXgM|9
Band lateral walks|band|c||pzQ2M_iY0D8|3
Band leg curl|band|b||dudXBPV4iEk|9
Band leg extension|band|ac||_jZu8S1j8vY|9
Band march|band|9||sHCqY3JHMGA|22
Band narrow-grip lat pulldown|band|16||9Hb6rWHxKUY|9
Band narrow-grip pronated pull-up|band|16||SiOsNdycqEc|9
Band overhead squat|band|ac||asKKYtoDrMo|9
Band overhead triceps extension|band|7||8GVCO0oklnI|3
Band pass through|band|9||Dv-Mx2Bvelc|9
Band Pendlay row|band|216||t7AwNxr_1vg|3
Band posterior shoulder stretch|stretch|52|s|M3i0hVa4YrU|9
Band press|band|57||eUOYdi6XLOY|9
Band pronated strict pull-up|band|16||TqvC3Drrxvg|9
Band pull apart|band|524|p|pASXdGKh-nc|3
Band pull through|band|bc3||asHOAGfTX2I|3
Band pulldown|band|16||X_E7iiSsklI|3
Band pullover|band|10||JAUVcWoIR-k|3
Band pullover with leg raise|band|10||CrlpcpExhHw|16
Band push-up|band|07||DOnQQMDt9ZA|9
Band reverse fly|band|52||PtKAtOXVbYU|3
Band Romanian deadlift|bar|bc3||Dj9AnrLqYd0|3
Band row|band|216||j7ABJGauUEk|3
Band row external rotation press|band|52||9LO24Xg_IU0|7
Band Russian kettlebell swing|kb|cb4||tA2ApYbKwTM|3
Band scapular protraction|band|52||Hv7PTdeJnQg|7
Band scapular push-up|band|07||x21pdolri14|9
Band shoulder extension|band|7||Zu8hdy2HpL4|9
Band shoulder extension stretch|stretch|7|s|NYxPyPOBt78|9
Band shoulder flexion|band|9||7g1XJ4YLW74|9
Band shoulder raise to abduction|band|c||pnB6kd8HwCo|9
Band side plank|band|9|ls|3Pk1duNhQiQ|9
Band side plank hip taps|band|9|l|KIY2YN6KSRQ|9
Band single-arm archer row|band|216|l|1o5r8EuW6Tw|16
Band single-arm chest press|band|07|l|CNr1ifvukjk|3
Band single-arm dumbbell Romanian deadlift|db|bc3|l|ZHMdyYQ3jY8|9
Band single-arm lat pulldown|band|16|l|s0MDw2_2Zs8|3
Band single-arm overhead triceps extension|band|7|l|P83f5rgQAYA|3
Band single-arm pec stretch|stretch|07|ls|vGwVtjE-HTI|9
Band single-arm reverse fly|band|52|l|jAzW4Hvke-E|3
Band single-arm supinated lat pulldown|band|16|l|4sd6T8f7mAk|3
Band single-arm triceps pushdown|band|7|l|mog-OHFsfSI|3
Band single-leg hip thrust march|bar|c|l|-lvNtFGhKG0|9
Band single-leg Romanian deadlift|bar|bc3|l|bIU5gUX3vLw|16
Band sissy squat|band|ac||bfmQ2JzzVsI|9
Band skull crusher|band|7||zVFahHKFLvk|0
Band squat to row|band|216||nvoWEG6nRzY|16
Band standing Pallof press|band|9|l|suXbr509tFQ|3
Band suitcase deadlift|bar|bc3||1lh5B7jGMQo|16
Band supinated lat pulldown|band|16||N8vmRGO77cU|3
Band supported leg lowering exercise|band|9||igmPypneU8E|16
Band supported single-arm pull-up|band|16|l|lOCdAjd8hm4|9
Band tall-kneeling hip extension|band|c||9I4x6clFcgU|3
Band tall-kneeling Pallof press|band|9|l|K905oB4vPMY|3
Band Tate press|band|7||7r1e_KAelK4|9
Band thruster|band|ac5||g9SmETJ7liI|16
Band triceps extension|band|7||YBEXkNNo-R8|9
Band triceps kickback|band|7||vzi_BxHuKqA|3
Band triceps pushdown|band|7||rdEIMo7EKyA|3
Band wall dead bug|band|9||qyFcPbE2mCk|3
Band wall slide|band|52||CRHD-DmV_A4|7
Band-assisted chin-up|band|16||hZxc9vXI4bk|16
Bar dip negatives|body|07||EVOWEhbJGGY|9
Bar muscle-up|body|16||HgrawhIXcQI|3
Bar push-up Smith machine|mach|07||wBAox4aobw4|1
Barbell ab rollout|bar|935||80wyM461lec|3
Barbell b stance hip thrust|bar|c|l|AtwobmIrJHQ|9
Barbell back rack Cossack squat|bar|dc|l|YZQP6D9LP4E|9
Barbell bench press|bar|07|p|ejI1Nlsul9k|3
Barbell bent shrug|bar|45||d9daNDIXtK8|10
Barbell Bulgarian split squat|bar|ac|l|oUVCn6_tJZc|3
Barbell curl|bar|68|p|arUUE_4-boQ|3
Barbell curl lying against an incline|bar|6|||
Barbell deadlift bent row complex|bar|216||PUNxkzCjWNk|1
Barbell deficit split squat|bar|ac|l|nOUgSFtYwLM|3
Barbell drag curl|bar|6||ZHa0OAcn7Bc|3
Barbell face pull|bar|52||hPWYuhJMUhU|10
Barbell front foot elevated split squat|bar|ac|l|R3UmN1Q4mzI|3
Barbell front rack Bulgarian split squat|bar|ac|l|RxTBacLKUHQ|3
Barbell front rack deficit split squat|bar|ac|l|3PJDK_KrM6g|3
Barbell front rack drop lunge|bar|ac|l|232QggyayZU|9
Barbell front rack front foot elevated split squat|bar|ac|l|7_JP9KmUNow|3
Barbell front rack knee over toe split squat|bar|ac|l|B9OusDYSx3I|3
Barbell front rack lunge|bar|ac|l|3HxRBXFOeuE|3
Barbell front rack reverse lunge|bar|ac|l|ftJZlvFrTX4|3
Barbell front rack reverse lunge from riser|bar|ac|l|l5IZhLF4zP8|3
Barbell front rack Russian step-up|bar|ac|l|KHHTwaBgTqg|3
Barbell front rack split squat|bar|ac|l|VsgCBIQE8gU|3
Barbell front rack step-up|bar|ac|l|X0m3G2FNxp0|3
Barbell front rack walking lunge|bar|ac||ntGrVrVVNU0|3
Barbell front raise|bar|5||F2RAOTffhxU|7
Barbell glute bridge|bar|ceb||cirBJ4FrxXQ|11
Barbell guillotine bench press|bar|057||cqJ2jm_YkaU|0
Barbell hack squat|bar|ae8||wXmv4crntw8|4
Barbell hip thrust|bar|ceb|p|wnbD-5d8tJM|3
Barbell hollow flutter kick|bar|9|s|u3s2K2gdKWI|9
Barbell hollow rock|bar|9||9LiZLs9umqM|9
Barbell incline shoulder raise|bar|50||3Y_RFoYl-dk|0
Barbell knee over toe split squat|bar|ac|l|8otUmk2kskg|3
Barbell lateral step-up|bar|ac|l|d-zhjYCTR-8|16
Barbell leg lowering|bar|9||KZX7ijjfHdc|9
Barbell lunge|bar|aec|pl|Z6i2IQqTuU0|3
Barbell overhead Bulgarian split squat|bar|ac|l|GfYWNi537EQ|3
Barbell overhead carry|bar|849|s|ULpnqrFng5I|3
Barbell overhead Cossack squat|bar|dc|l|ulzoZOHicyU|9
Barbell overhead hold|bar|59|s|XDOLz_QQB3U|9
Barbell overhead lunge|bar|ac|l|EMbD5MYtIFE|3
Barbell overhead press|bar|507|p|lPFwcHl0a2c|1
Barbell overhead reverse lunge|bar|ac|l|j6qhmcRRMNI|3
Barbell overhead split squat|bar|ac|l|wQrvCnYb4yw|3
Barbell overhead triceps extension|bar|7||6spxyBfXRMc|7
Barbell overhead walking lunge|bar|ac||FNxw5EFPjfg|3
Barbell pullover|bar|10||E4NQ5DfqwbU|3
Barbell rack pike leg lifts|bar|9||-BsGr0-O170|9
Barbell rear delt row|bar|561||XagV4XfG9fo|1
Barbell reverse lunge|bar|ac|l|qfpaNBDhidg|3
Barbell reverse lunge from riser|bar|ac|l|tNkofNXbUig|3
Barbell row to chest|bar|216||UPGuwx7GQ9s|10
Barbell Russian step-up|bar|ac|l|SEh-o4ousa0|3
Barbell seated calf raise|bar|e||PMYBu2wyczo|3
Barbell shrug|bar|4|p|M_MjF5Nm_h4|10
Barbell shrug behind the back|bar|482||ptBvX0z_in4|12
Barbell side bend|bar|93|l|2EVZzC88mk4|7
Barbell side split squat|bar|aeb|l|FQi20qWvy1E|13
Barbell skull crusher|bar|7||l3rHYPtMUo8|10
Barbell split squat|bar|ac|l|iHkBjcx9CiQ|3
Barbell step-up|bar|aec|l|eRORoA6n_QQ|3
Barbell walking lunge|bar|aec||bdbJ_aRjw-4|3
Barbell windshield wipers|bar|9||gvxlTrF04oI|3
Barbell wrist curl|bar|8||lA3QwdAn19Y|7
Barbell wrist extension|bar|8||irJCxvAbmeE|7
Barski snatch|bar|cb4||x1R_M2VyE9A|7
Battling ropes|body|508||4aT3IyKOo5M|3
Bear crawl|body|9|s|tMRBVBMAga4|1
Bear crawl sled drags|mach|aec|s||
Bear hug jump squat|body|ac||ZA8hR59_Nrs|9
Bearhug Kang squat|body|bc3||uTm5VrB_Oo0|3
Behind back kettlebell good morning|kb|bc3||JSnE5Cv-Pj4|3
Behind head chest stretch|stretch|05|s||
Behind the back neck stretch|stretch|f|s|Y1613FV1SR8|9
Behind the back wrist curl|bar|8||sVLVLcsfWSo|1
Behind the neck cable lat pulldown|cable|57||DxghKtN-bSM|3
Behind the neck push jerk|bar|57||LPCGVsBXSIs|3
Behind the neck snatch grip push jerk|bar|57||HScuQwsFiG4|3
Behind the neck split jerk|bar|57||2y6hBkFCpQ0|3
Behind the neck strict press|bar|57||12ypP80jJUc|3
Behind the neck thruster|bar|57||hdmK6RfXJg8|3
Belt squat|mach|ac||qcM16Goe0wQ|3
Belt squat machine Bulgarian split squat|mach|ac|l|XX19D0bvewE|3
Belt squat machine calf raise|mach|e||cVX6BtSIkcA|3
Belt squat machine donkey calf raise|mach|e||QYfIF7EJhP0|3
Belt squat machine hack squat squat|mach|ac||VoywKBMZqH0|3
Belt squat machine march|mach|ac||XcaF-e4kAEk|3
Belt squat machine reverse lunge|mach|ac|l|LoRX-ASUbxs|3
Belt squat machine split squat|mach|ac|l|o1fnoZsQ6oI|3
Belt squat machine wide stance squat|mach|ac||M8h2UAMm4H0|3
Bench dip|body|705|p|yvAzWxRsnqU|3
Bench jack knife|body|9||Zb_riWGCd-Y|7
Bench jump|body|aec||EejypiDSFiE|8
Bench plank dumbbell row|db|29||YWEOQPUnAC4|9
Bench press with band|band|057|||
Bench press with chains|bar|701||6UKcYcDme-Y|14
Bench sprint|cardio|aec|m|f9opH_r6k9I|0
Bench support landmine meadow row|bar|216||PSDB4HfuraI|9
Bend and lift|body|3||ID1KMP2AKfc|28
Bent hollow hold|body|9|s|lUtxvHizvsw|3
Bent hollow rock|body|9||DEB3oY9yRWk|3
Bent knee Copenhagen plank|body|dc|ls|JGS8ZWHFO2Y|9
Bent knee Copenhagen raise|body|dc|l|OygjGj19bBg|9
Bent knee good morning|bar|bc3||PTAkzs3M27E|3
Bent press|kb|9cb|l||
Bent-knee hip raise|body|9||P3HvB3fCD9Y|7
Bent-over band pull apart|band|52||So_U-1QjiJU|9
Bent-over barbell row|bar|261|p|9Gf-Ourup_k|3
Bent-over cable chest fly|cable|07||U_V40Rx-AKY|9
Bent-over elbowing row|db|216||ZubXIXmXtvY|3
Bent-over EZ bar curl|bar|6||YU_WhDVW3ns|3
Bent-over EZ bar reverse curl|bar|68||SgatA8zWlm8|3
Bent-over low-pulley side lateral|cable|532||7FxJzRJxGME|3
Bent-over plate reverse fly|other|52||_Aiz4eY0Tc0|9
Bent-over scap retraction isometric|body|52|s|c8GmhKHZWI0|9
Bent-over scap retractions|body|52||nPuYXRkFLJg|9
Bicycling|cardio|aec|m||
Bike erg|cardio|ac|m|o0j8-anPZoc|3
Bird dog|body|3|pl|DBWdijCeSIM|7
Bird dog row|body|216|l|zFcEXItRh6s|9
Block clean|bar|cb4||T4EAdzwVEg4|7
Block clean and jerk|bar|ac5||Me19vCUE4OE|7
Block clean deadlift|bar|cb4||HFRz3Sb6gUk|7
Block clean high-pull|bar|cb4||FwBpJiZzbeo|7
Block clean pull|bar|cb4||maJvSt6nE1A|7
Block power clean|bar|cb4||D0QwEQLbAYs|7
Block power snatch|bar|cb4||yN1ouEOGpag|7
Block snatch|bar|cb4||hWLOXxFDz9o|7
Block snatch deadlift|bar|cb4||5MfhCKg6sVo|7
Block snatch high-pull|bar|cb4||yGhY6_NjPuY|7
Block snatch pull|bar|cb4||ClpxzYm4Zoo|7
Board press|bar|708|||
Body triceps press|body|7|||
Body-up|body|798|||
Bodyweight alternating drop lunge|body|ac||8CY9HrRKJhw|9
Bodyweight cross body Jefferson curl|body|3b||19yTxDAG_sk|9
Bodyweight cross body squat|body|ac||sl45JzRiAKc|9
Bodyweight deficit curtsy lunge|body|ac|l|W86Yf73UhJQ|9
Bodyweight drop lunge|body|ac|l|JT-cu26EeEg|9
Bodyweight fly|body|095|||
Bodyweight hip thrust isometric|body|c|s|gpKzgci8ctE|9
Bodyweight overhead drop lunge|body|ac|l|py7PAzXMw9U|9
Bodyweight pullover|body|10||hI7Cag_mdWE|9
Bodyweight split stance Romanian deadlift|body|bc3|l|8C2yROR3Jqc|9
Bodyweight step-up into curtsy lunge|body|ac|l|7NemjgCe-P4|16
Bodyweight step-up into reverse lunge|body|ac|l|UdtGvKISn0M|16
Bodyweight tibialis raise|body|e||uUcthh4P8Z0|9
Bodyweight Turkish sit-up|body|95c|l|84sFBjxOKCA|9
Bodyweight walking lunge|body|aec||6wZoPedlpok|3
Bosu ball cable crunch with side bends|cable|9|||
Bottom of bench dip stretch|stretch|7|s|IYqqSQmj2FA|9
Bottom of dip hold|body|07|s|v6JCSotpPLY|3
Bottom of dip stretch|stretch|07|s|X2_slku47Es|9
Bottom of pistol isometric|body|ac|ls|d65KZ3fHyHA|9
Bottom of pistol isometric switches|body|ac|ls|r6xEm7A1O0g|9
Bottom of ring dip hold|body|07|s|QfgrZHLoDNY|3
Bottom up overhead squat|bar|ac||Wf8pLthQZko|3
Bottoms up|body|9|||
Bottoms up carry|other|849|s|BGscPLRSLuw|3
Bottoms up goblet squat|kb|ac||gG7lsvTttpI|4
Bottoms up kettlebell side plank|kb|9|ls|gHMjamQGSd0|9
Bottoms up kettlebell windmill press|kb|9|l|5_cU9ipHtH4|9
Bottoms up overhead carry|other|849|s|DnBo4q2E5p8|3
Bottoms up pistol|body|ac|l|OuK_kOpBBf8|3
Bottoms up press|kb|57||i_d4p17ejkM|3
Bottoms up single-arm carry|kb|849|ls|0i2Aa8gV-VY|3
Bottoms up single-arm overhead carry|kb|849|ls|Jzw6-_Y_Ero|3
Bottoms up single-arm press|kb|57|l|9e53jusaurI|3
Bottoms up Turkish sit-up|kb|95c|l|jtENz2MTPEk|9
Bottoms-up kettlebell hold|kb|59|s|66fcVrq_mpo|16
Box drop into squat|body|ac||bnGaAuCamVU|3
Box goblet squat|kb|ac||uzjfcTvgpoc|3
Box jump|body|ac|p|d2z2_rRkpAo|7
Box jump into squat at top|body|ac||4vFNAfeEsn0|3
Box jump rebound|body|ac||J4IG4ItEAlY|3
Box jump ring push-up|body|07||oiuMRrQnyRI|22
Box jump step down|body|ac||W5QzqIbEWvk|3
Box pistol isometric|body|ac|ls|esLFnAqDC4Y|9
Box pistol negatives|body|ac|l|ivCsYR5Wea8|9
Box shoulder stretch|stretch|52|s|3YExxNF9dY0|3
Box skip|body|bcd|||
Box squat|bar|ade|p|eInxVS3h7fc|3
Box squat with band|bar|acd||Nwx_xD5YKmc|9
Box squat with chains|bar|acd||pUpmmQbCh6E|15
Brachialis foam rolling|stretch|6|s||
Bradford press|bar|57||9VWorwEv48o|3
Bradford Z press|bar|57||v2DbiAqKAAc|9
Bridge pose|stretch|c|s|c9uHOCLcdbA|9
Broad box jump|body|ac||x6Nx7abx1tU|9
Broad jump|body|ac||AOkmLTD8J24|7
Bulgarian ring dip|body|07||txAxDtzVd7I|9
Bulgarian ring row|body|216||5CxPrNkhm2k|9
Bulgarian row|body|216||O7np9_GuPjM|9
Bulgarian split squat|body|ac|pl|3fxmRoIE_fk|3
Burpee|body|a05|p|Ozqwsv3kggA|3
Burpee bar muscle-up|body|16||sMDiVR7k7f4|3
Burpee box jump|body|a59||HWkusQYVQAo|3
Burpee box step-up|body|a59|l|zG_3O9Mbu24|9
Burpee high jump|body|a59||iF4K4QLxd7U|9
Burpee jump over box|body|a59||MkIMKuUXmhM|3
Burpee jumping bar muscle-up|body|16||Td0oHA9j0OU|9
Burpee jumping chest to bar pull-up|body|16||kR-p8hBAnEk|3
Burpee jumping pull-up|body|16||YHTCWw1RK6I|3
Burpee jumping ring muscle-up|body|16||-9Cc6YuHwAo|9
Burpee kipping chest to bar pull-up|body|16||QLjjao_YOdM|3
Burpee kipping pull-up|body|16||m59SDIAnmis|3
Burpee lateral bench hop|body|a59||hyjoyXawMWM|9
Burpee lateral hop|body|a59||KkB7YNOxTh4|9
Burpee over bar|body|a59||CzwZ1uWgL-0|9
Burpee over barbell|bar|a59||7KN4tBvMFX0|1
Burpee over kettlebell|kb|a59||r3CCMy0wvsI|9
Burpee pullover|body|10||nLK-wYWeFMA|9
Burpee ring muscle-up|body|16||j7T-mJHufA8|3
Burpee strict chest to bar pull-up|body|16||BbfmenqULIM|3
Burpee strict pull-up|body|16||BBhlyONSTqQ|3
Burpee supinated pull-up|body|16||uRH4MEAs964|9
Burpee to alternating high knee|body|a59||DuCWA5oZ6Nw|9
Burpee to medicine ball press|other|a59||u-B7efnydng|1
Burpee to plate|other|a59||CHYz1IYfFXA|3
Burpee to skater jump|body|a59||-AGR0HSzbWI|9
Burpee to tuck jump|body|9||BRtQfRE0zGk|9
Burpee toes to bar|body|9||p3hvtjNfNdM|3
Butt kick|body|bae|||
Butt-ups|body|9|||
Butterfly chest to bar pull-up|body|16||2KnaNzG38dw|3
Butterfly pull-up|body|16||t8GZLgueYG8|3
Butterfly stretch|stretch|dc|s|1ZppsmuaVqk|9
Cable back squat|cable|ac||Ky0GOxkWNTo|3
Cable belt squat|cable|ac||V0sTh7oYJZs|3
Cable bench press with bar|cable|07||NhD3h6RG2TA|3
Cable calf raise|cable|e||i7M78X1YMs8|3
Cable concentration curl|cable|6|l|qoGOFDBJTtg|3
Cable concentration triceps extension|cable|7|l|Px-c3Poyzig|7
Cable crossover lateral raise|cable|5||eSicQYp8CHo|3
Cable crossover triceps extension|cable|7||Ss7AUNkS03I|3
Cable crunch|cable|9|p|W_dwbtaLup0|3
Cable Cuban rotation|cable|52||MSA3PQn_2JU|3
Cable curl with iso hold|cable|6|s|c5ydIJJAsh8|3
Cable cyclist back squat|cable|ac||Ev2MktuY-MQ|3
Cable cyclist front squat|cable|ac||sbUBqjz-OcU|3
Cable cyclist goblet squat|cable|ac||3-jDnH1noxI|3
Cable deadlift|cable|a8c|||
Cable drag curl|cable|6||k7lmR8Y2lLM|9
Cable EZ bar curl|cable|6||opFVuRi_3b8|10
Cable face curl|cable|6||4T2-khkHqN0|3
Cable fly|cable|07|p|qmqcvMCf3fs|3
Cable fly high to low|cable|07||xymazRN1pQI|3
Cable forearm curl|cable|8||hzBQcjJxDQI|9
Cable front squat|cable|ac||Cjl9KN-SEUw|3
Cable glute kickback|cable|c||iElJ4Ngx--k|3
Cable goblet Bulgarian split squat|cable|ac|l|_Z9EWJqibwQ|3
Cable goblet curtsy lunge|cable|ac|l|eogK4R7TfzE|3
Cable goblet squat|cable|ac||YnuRlGWDLvc|3
Cable hammer curl rope attachment|cable|6||4DNcAPd5lVw|16
Cable hip abduction|cable|c||WLwzA9S2aek|3
Cable hip adduction|cable|d||bXVULr7JZ-k|3
Cable hip thrust|cable|c||QIxH5MDsQpY|3
Cable incline pushdown|cable|1||BRkbf7tBE88|0
Cable incline triceps extension|cable|7||iW_dlMLEBmM|0
Cable internal rotation|cable|5|||
Cable Iron cross|cable|0||SyrQiwTukUg|0
Cable judo flip|cable|9|||
Cable kickstand goblet squat|cable|ac|l|2od4EuKC8yk|3
Cable lat pulldown machine isometric hold|cable|16|s|NNQ0Fjx8Xyk|3
Cable lateral raise|cable|5|p|dQPTeeqgJqA|3
Cable lying triceps extension|cable|7||0L4jI28jkW4|9
Cable oblique rotation|cable|9||rB0GwKy8UMg|3
Cable Pallof reverse lunge|cable|9|l|7rmj560EofQ|3
Cable Pallof split squat|cable|9|l|jPRFafIM5PQ|3
Cable preacher curl|cable|68||XT9aQyy5Vmg|9
Cable pull through|cable|bc3|p|A30YKvpWGu4|3
Cable pullover|cable|10||7yPPmkKFmcg|3
Cable reverse crunch|cable|9||OUznlJnlgP0|3
Cable reverse fly|cable|52||qDnwFycUW0I|3
Cable reverse squat|cable|ac||X4F2K5IjRE4|9
Cable Romanian deadlift|cable|bc3||8YSRjsClDhY|3
Cable rope rear-delt row|cable|562||5ZC4LagfDQ4|3
Cable row to external rotation|cable|52||x5iJR1DP378|3
Cable row to reverse fly|cable|52||ugsvEyP95Vo|3
Cable Russian twist|cable|9||5xK6CV_tV4Q|3
Cable seated crunch|cable|9||gQT76pz_X9Y|0
Cable seated lateral raise|cable|524||eozOiJMU2f8|12
Cable shoulder press|cable|57||pRDhdTBbnQI|3
Cable shrug|cable|4||YykmcX2b-LY|10
Cable side bend|cable|9|l|nuxChU05eWY|3
Cable side shrug|cable|45||2zaT3WAgZi0|10
Cable single-arm Cuban rotation|cable|52|l|JUcQqK9pWI0|3
Cable single-arm external rotation|cable|52|l|3DMyOwvPbIE|3
Cable single-arm front raise|cable|5|l|acozHQv1JLk|3
Cable single-arm lateral raise|cable|5|l|oZ6VrySl5Yo|3
Cable single-arm overhead press|cable|57|l|idM16Yv4t0Q|3
Cable single-arm side shrug|cable|45|l|BeIcUXQ3RDc|10
Cable single-arm triceps extension|cable|7|l|HCP5ZxpbaCA|3
Cable squat to face pull|cable|52||qpdwOPNZeDw|3
Cable sumo Romanian deadlift|cable|bc3||lTPERXua4Wc|3
Cable supinated front raise|cable|5||JCrGdyp3mWw|3
Cable supinated single-arm front raise|cable|5|l|zVCpmgGpvd8|3
Cable T-bar row|cable|216||zYlzFIQfpRA|7
Cable triceps extension|cable|7||6KBo9fm-cAw|16
Cable triceps kickback|cable|7||c8_a-jjTrOo|3
Cable underhand fly|cable|07||e_8HLu59-to|10
Cable wrist curl|cable|8||WVAaKJvToe0|10
Cable Y pull|cable|52||eOzG1koOjKY|3
Cable Y raise|cable|52||viuWsaLToNE|9
Cable Z press|cable|57||fec5iJuw678|3
Cable Zercher squat|cable|ac||rBt6NtD0wQM|3
Cable Zottman curl|cable|68||rFzgqNpjcmA|3
Calf raise on a dumbbell|db|e||ADIDoYt_ko4|3
Calf raise with band|band|e|||
Calf stretch elbows against wall|stretch|e|s||
Calf-machine shoulder shrug|mach|4|||
Calves foam rolling|stretch|e|s||
Cambered bar bench press|bar|07||_9VlfuYYC7w|10
Cambered bar row|bar|216||jiowkUMomlw|10
Camel|stretch|3|s|sNgjrX99WEo|3
Captain's chair Garhammer raise|body|9||o-mDa3ykOuM|3
Captain's chair knee tucks|body|9||zgM7LhKHUvw|3
Captain's chair L-sit|body|9|s|_REMXV-QMcM|3
Captain's chair L-sit flutter kick|body|9|s|s580_ntIZt4|3
Captain's chair oblique raise|body|9||FZOxqOEfLwg|3
Captain's chair single-leg knee tuck|body|9|l|CKa5E_Vz1ts|3
Captain's chair single-leg leg raise|body|9|l|-CtLaKfq1Sw|3
Captain's chair weighted leg raise|other|9||BmfzlL_Tv6s|3
Car deadlift|bar|a8c|||
Carioca quick step|body|d9c||XEw2SLBP-oE|12
Cat cow|stretch|3||lmKhCTz0y8w|3
Cat stretch|stretch|324||Y-s5X4yKPCs|5
Catch and overhead throw|other|190||AXwrxkYjJWQ|6
Chain front squat|bar|ac||cME_aZ3AgC8|7
Chain handle extension|body|7|||
Chain press|body|057||8YYHWMNRhlk|8
Chainsaw row|db|216||vlBx0SF4ZNk|3
Chair assisted squat|body|ac||4k1SPQ9tEMg|17
Chair leg extended stretch|stretch|bd|s||
Chair lower back stretch|stretch|13|s||
Chair squat|body|aec|||
Chair upper body stretch|stretch|560|s||
Chest and front of shoulder stretch|stretch|05|s||
Chest fly machine|mach|07|p|X3Nj2ZPwW04|3
Chest press machine|mach|07|p|NwzUje3z0qY|10
Chest stretch on stability ball|stretch|0|s||
Chest-supported cable triceps pushdown|cable|7||e60EKJzv2Go|3
Chest-supported dumbbell front raise|db|5||1XWUKtGzmxc|9
Chest-supported dumbbell hammer curl|db|68||WFbbuXOvl0Y|3
Chest-supported dumbbell lat kickback|db|16||BOOVTnFLDPI|3
Chest-supported dumbbell lateral raise|db|5||tsGvloJ96pg|9
Chest-supported dumbbell reverse curl|db|68||A0QNifVNou4|3
Chest-supported dumbbell triceps kickback|db|7||ucDrxT3UB4U|3
Chest-supported EZ bar curl|bar|6||OsdiiEDwXU4|3
Chest-supported EZ bar reverse curl|bar|68||aQjgsMk8nVU|3
Chest-supported incline dumbbell row|db|216||0-DXJiceG-0|3
Chest-supported neutral-grip row machine|mach|216||AW-gYqks9S0|3
Chest-supported row machine|mach|216|p|XynJM1hC5ME|3
Chest-supported row machine isometric hold|mach|216|s|FmQva_rSd-M|3
Chest-supported single-arm band lat pulldown|band|16|l|D9_sPewUHnI|9
Chest-supported single-arm cable lat pulldown|cable|16|l|4Q8IdKcqIok|9
Chest-supported single-arm cable triceps kickback|cable|7|l|1-_p9p_USO0|3
Chest-supported single-arm dumbbell curl|db|6|l|fzQgBnwvF08|3
Chest-supported single-arm dumbbell hammer curl|db|68|l|ISWfPISAf-0|3
Chest-supported single-arm dumbbell lat kickback|db|16|l|eQYDkhPwQ7U|3
Chest-supported single-arm dumbbell reverse curl|db|68|l|QVbuRpSdwdc|3
Chest-supported single-arm dumbbell triceps kickback|db|7|l|JIPO_RScEIQ|3
Chest-supported single-arm Zottman curl|db|68|l|bxJTC59MIX4|3
Chest-supported supinated grip row machine|mach|216||qlaokb4Byp0|3
Chest-supported Zottman curl|db|68||Kzt_4TrN5x4|3
Child's pose|stretch|3|ps|qgQ2JygHoF0|9
Child's pose reach through|stretch|3|s|v4Ka4yLMIYc|9
Child's pose with lat stretch|stretch|16|s|OVopju_3qWA|9
Child's pose Y raise|stretch|52|s|lgvc1KIay5c|9
Chin to chest stretch|stretch|f4|s||
Chin-up|body|168|p|0PhzdeDENF0|7
Chinese dumbbell row|db|216||o_Ul5lc7Vkw|9
Chinese plank back|body|9|s|nDYT0zUlC2w|9
Chinese plank face down|body|9|s|IWAsmK7Clqg|9
Chinese plank face up|body|9|s|FkvKR3nkQts|9
Chinese plank front|body|9|s|crOENtBfluo|9
Circus bell|body|58c||vJ42I9I8WSM|12
Clamshell|body|c|l|wRlgcPJ-F-w|7
Clamshell side plank hip thrust|body|c|ls|d82ejOSX8ZE|9
Clapping push-up|body|07||zmQ3D6BKyqE|3
Clean|bar|be8||A0_v4nDdmjQ|3
Clean and jerk|bar|59c|p|bv-KS3lY9w4|3
Clean and press|bar|59e||cES421hku2o|7
Clean and push jerk|bar|ac5||GqAEuwXQXRU|22
Clean bench pull|bar|cb4||9V6U60zLeC0|7
Clean deadlift|bar|b8c||HF8apR2EQtQ|3
Clean drops|bar|cb4||XC93V6_1JzY|22
Clean high pull|bar|cb4||h-IVRKEu48s|3
Clean high-pull on riser|bar|cb4||fwdCsrj_VMI|7
Clean lift off|bar|cb4||MBJwkwt8ztg|3
Clean on riser|bar|cb4||DRCr6GH08YY|7
Clean pull|bar|a8c||dhY4CIAaAXM|3
Clean rack support|bar|cb4|s|Doa9in4elBs|7
Clean shrug|bar|485||l5CVf0ztMMs|7
Clean-grip snatch|bar|cb4||CTuSVXs_0To|7
Clock push-up|body|057|||
Close-grip barbell floor press|bar|7||-uO9kMDzWsQ|3
Close-grip bench press|bar|705|p|CGqKy5wiY8o|3
Close-grip chin-up|body|16||qVztO-F-IwI|17
Close-grip EZ bar curl|bar|68||-gSM-kqNlUw|3
Close-grip EZ bar curl with band|bar|68||-gSM-kqNlUw|3
Close-grip EZ bar press|bar|705||4Ttvo2a64aY|12
Close-grip front lat pulldown|cable|162||ecRF8ERf2q4|1
Close-grip overhead squat|bar|ac||niWfdZNJf30|3
Close-grip push-up|body|7||68S-aDrGCUo|16
Close-grip push-up off of a dumbbell|body|790||jR65wQWPLs0|12
Close-grip standing barbell curl|bar|68||h7c51S3wh8g|0
Cobra stretch|stretch|3|s|o7zI1pT1Mfw|9
Cocoons|body|9||t2vQj0PmdCE|12
Conan's wheel|body|a96|||
Concentration curl|db|68|pl|iJ-FAFeTJ2k|3
Contralateral dumbbell overhead step-up|db|ac|l|XJmnB32JJVw|9
Contralateral plank dumbbell row|db|29|l|9oi6HhquyIU|9
Contralateral ring row|body|216|l|sgMvfqsZx8E|9
Contralateral Superman|body|3|l|0dtNTOZ5VVo|9
Copenhagen complex|body|dc|l|HAs_NgyTtOo|7
Copenhagen kick|body|dc|l|4NNOrKyboqo|7
Copenhagen plank|body|dc|ls|tKb76R21AfM|3
Copenhagen plank lift|body|dc|ls|i965d8Rn-XA|7
Copenhagen raise|body|dc|l|0Cwk_wwL6uM|9
Copenhagen roll|body|dc|l|5Y7H4nt1AdY|7
Copenhagen side plank cable row|cable|29|l|kS7MJQD2DAc|3
Copenhagen tuck plank|body|dc|ls|eDLtJ1w7yL0|3
Cossack squat|body|dc|l|Qn5r1xZkC5Q|7
Cossack squat hold|body|dc|ls|wKOorbMHibU|9
Counterbalance box squat|body|ac||RJtr8iEoJsc|3
Counterbalance squat|body|ac||_8u1vEVSzQc|3
Cow dog stretch|stretch|3|s|2TMb8Qzezlo|5
Crab reach|body|9||rsBVxRzMMik|9
Crab walk|body|ac|s|Xwcbm93mM-o|22
Crawl tap|body|9|s|_6H93Ch-YnM|28
Cross body band pull apart|band|52||VHXbKDKMRvk|9
Cross body cable triceps extension|cable|7||xHEs2sRIHh0|9
Cross body dumbbell Romanian deadlift|db|bc3||xYojZkJZYac|9
Cross body hammer curl|db|68||QltplrVDy4Y|9
Cross body kettlebell hold|kb|59|s|xYF7yaO1Jpo|9
Cross body landmine press|bar|57||wRIBCtbEWQs|9
Cross body landmine press half-kneeling|bar|57|l|dBa3mLBz_hg|9
Cross body mountain climber|body|9||HWJfdGnqFA8|17
Cross body Romanian deadlift|bar|bc3||D0MTqjq20OY|7
Cross body stretch|stretch|3|s|KRd5S4FsOJ8|9
Cross body toe touch|body|9||0hk3wAMkr5c|9
Cross over with band|band|065|||
Cross-body crunch|body|9|||
Crossover step-up|body|07|l|BkJATNEwNGQ|3
Crucifix|body|58|||
Crunch|body|9|p|aqn-hqIk4rk|7
Crunch hands overhead|body|9||ey5fxii7i9U|0
Crush grip bent-over row isometric|bar|216|s|CsH429NHTUI|9
Crush grip dumbbell biceps curl|db|6||at2g_OGyuDE|9
Crush grip dumbbell pullover|db|10||eMllIR4sF64|9
Crush grip dumbbell rotational deadlift|db|bc3||4UlpkqcijlM|9
Crush grip dumbbell Z press|db|57||_othSKjqF30|9
Crush grip hammer curl|bar|68||zrZY7xc6H5w|9
Crush grip hollow hold|body|9|s|bHBX86lpsFw|9
Crush grip hollow rock|body|9||2BW7JSeYGZs|9
Crush grip JM press|bar|7||IaCrBxYJ_-A|9
Crush grip kettlebell bench press|kb|07||NKpWQbw2L68|9
Crush grip kettlebell floor press|kb|07||v-zeDF4m8Nw|9
Crush grip kettlebell rotational deadlift|kb|bc3||r_cTyY1ScBE|9
Crush grip rotational Romanian deadlift|bar|bc3||xOjJFb7wdxA|9
Crush grip row to deadlift|bar|216||4dNNLqGbXho|9
Crush grip weight L crunch|body|9||MOMphU373ow|9
Cuban press|db|54||zD4Vp44roow|17
Curtsy squat|body|ac|l|jAhOzjuFnxU|9
Curtsy squat kickstand pistol squat|body|ac|l|BuA6D8Yx9qU|9
Curtsy squat on slider|body|ac|l|eaFltJzG2GU|3
Curtsy squat to Cossack lunge|body|dc|l|damUG8Nuvv4|9
Curtsy squat to high knee|body|ac|l|xl5AUChNeW4|9
Cyclist air squat|body|ac||7GBBdCDWpn4|9
Cyclist back squat|bar|ac||mn06pDMn7Tc|3
Cyclist Bulgarian split squat|bar|ac|l|-tPAIzh2v8Q|9
Cyclist dumbbell thruster|db|ac5||qoswYkyJG-I|9
Cyclist front squat|bar|ac||17ZlRenhtYc|3
Cyclist goblet squat|db|ac||TysYZ7rKhpM|3
Cyclist kettlebell 1.25-rep back squat|kb|ac||F9d9TzPELI0|9
Cyclist leg behind goblet squat|db|ac||sprLphAt-s8|9
Cyclist overhead squat|bar|ac||OcOs7LL2LVA|3
Cyclist single-arm overhead squat|bar|ac|l|PSRoSLw3GME|9
Cyclist split squat|bar|ac|l|s8pxFT-bkgQ|9
Cyclist suitcase dumbbell squat|db|ac||m7FZVUZwxbQ|3
Cyclist suitcase kettlebell squat|kb|ac||6caQpfXMvyw|3
DBall bear hug split squat|other|ac|l|L2r9KwUzb7Y|3
DBall bearhug Bulgarian split squat|other|ac|l|6mWH8sR4UdQ|3
DBall bearhug deficit split squat|other|ac|l|nWCXaFMjz5M|3
DBall bearhug front foot elevated split squat|other|ac|l|FTIjrsWdL1c|3
DBall bearhug jump lunge|other|ac|l|G3cVDjRNUFs|3
DBall bearhug lunge|other|ac|l|EK1LPtKUdAI|3
DBall bearhug lunge from a riser|other|ac|l|JodPXAGPHEg|3
DBall bearhug reverse lunge|other|ac|l|iPya8hi6h0Y|3
DBall bearhug reverse lunge from a riser|other|ac|l|tv1tbA4AgD4|3
DBall bearhug squat|other|ac||LtNSUhZJWJU|3
DBall bearhug step-up|other|ac|l|ZdRzDlUBt0I|3
DBall bearhug walking lunge|other|ac||zIZiibiiuEE|3
DBall on shoulder Bulgarian split squat|other|ac|l|0zBGE0gjXDY|3
DBall on shoulder deficit split squat|other|ac|l|43N3BptC9Q8|3
DBall on shoulder front foot elevated split squat|other|ac|l|fu4qmayivDs|3
DBall on shoulder jump lunge|other|ac|l|_K-md1AbBic|3
DBall on shoulder lunge|other|ac|l|c6KsMwfzRW8|3
DBall on shoulder lunge from a riser|other|ac|l|6yNt8VyCkcs|3
DBall on shoulder reverse lunge|other|ac|l|PxVZcT-W7IQ|3
DBall on shoulder reverse lunge from a riser|other|ac|l|S7ieHsAv1bY|3
DBall on shoulder split squat|other|ac|l|5yudiUJLNMU|3
DBall on shoulder step-up|other|ac|l|0k5-xN0ds4k|3
DBall on shoulder walking lunge|other|ac||K-zjImFbaNA|3
Dead bug|body|9|p|ZtwcT5g4Tb8|7
Dead bug crunch|body|9||Owfzjb56dn0|3
Dead bug dumbbell pullover|db|10||7ee9w2zYFr0|3
Dead bug floor angels|body|9||2zNom4qg6JI|3
Dead bug Pallof press|cable|9|l|W-jJ--PpHd8|3
Dead bug to side plank clamshell roll|body|c|l|gjVBUC_OXQ4|3
Dead bug with single-arm overhead reach|body|9|l|qUDylBiOxz4|3
Dead hang|body|16|ps|0Bx_Ap7-EwU|3
Deadlift|bar|cba|p|TN3DHmd1Fe8|3
Deadlift to knee|bar|bc3||AUoQsclQQow|3
Deadlift with band|bar|38c||nYTeGKhnfi0|3
Deadlift with chains|bar|38c|||
Death march|db|bc3||YetE6iN1wbc|7
Decline barbell bench press|bar|057|p|Qr9dglKXQyQ|3
Decline close-grip barbell bench press|bar|7||laz-SsE9CVk|3
Decline close-grip bench to skull crusher|bar|705||MLfXovxCx6M|12
Decline crunch|body|9||dVO_yOfvp3A|3
Decline dumbbell bench press|db|057||2B6WxyLaIrE|3
Decline dumbbell crush press|db|07||zEVkDmS61W4|3
Decline dumbbell eccentric fly to press|db|07||nLnoBoXVWfs|3
Decline dumbbell fly|db|0||-sKN_PL4-pQ|3
Decline dumbbell neutral-grip bench press|db|07||O4pE-4RcVxQ|3
Decline dumbbell triceps extension|db|7|||
Decline EZ bar triceps extension|bar|7||qTAqQd26arw|0
Decline oblique crunch|body|9||DCKzQWNM22Q|3
Decline oblique sit-up|body|9||sD0P0hNTDTM|3
Decline push-up|body|057||5U0PUZyZlww|9
Decline reverse crunch|body|9||YcMj0EEadQo|1
Decline Russian twist|body|9||UMGJdb2W4E4|7
Decline single-arm dumbbell bench press|db|07|l|SisxAKThq70|3
Decline single-arm dumbbell fly|db|07|l|udvhxrvEivs|3
Decline single-arm dumbbell row|db|216|l|daWoYkSN14o|1
Decline sit-up|body|9||M0Z-HtAVr1g|3
Decline supinated barbell bench press|bar|07||G9NpuxnNvZE|3
Decline supinated dumbbell bench press|db|07||0OclshGrIoc|3
Decline weighted sit-up|other|9||PhvG-BQgnBU|3
Deficit band Romanian deadlift|bar|bc3||U91Bnt-IpaQ|9
Deficit clean grip deadlift|bar|cb4||xUg4-OSA6sU|9
Deficit clean grip Romanian deadlift|bar|cb4||QvS-zXFinLw|9
Deficit clean pull|bar|cb4||6HBcttxsOpQ|9
Deficit Cossack lunge|body|dc|l|GTFkFV88jBo|9
Deficit deadlift|bar|38c||b_uwLgvm6P0|3
Deficit double dumbbell sumo deadlift|db|bc3||cTKJAcNEBtU|9
Deficit double kettlebell sumo deadlift|kb|bc3||U0su_R--Rsk|9
Deficit dumbbell hip thrust|db|c||72qMl-n0ERo|9
Deficit forward lunge|body|ac|l|uc4DPBnbL1c|9
Deficit goblet Cossack lunge|kb|dc|l|EzKtSL9K6Vg|9
Deficit hip thrust bodyweight|body|c||BnEiGbFGABs|9
Deficit kipping handstand push-up|body|57||Kr5qgzmbc5A|9
Deficit landmine row|bar|216||Bvadgsyskmw|9
Deficit pike handstand push-up negative|body|57||fZQyCyUYjko|9
Deficit push-up|body|07||gmNlqsE3Onc|10
Deficit Romanian deadlift|bar|bc3||PIo0RYHNuEo|9
Deficit shrimp squat|body|ac|l|zLz3DWAVrPc|9
Deficit single-leg landmine Romanian deadlift|bar|bc3|l|AaJMPDVumK8|9
Deficit Smith machine bent-over row|mach|216||nRmzPJSkRt0|9
Deficit snatch deadlift|bar|cb4||pHIr8J1h4rM|9
Deficit snatch pull|bar|cb4||m-ab3b3Hyhk|9
Deficit split squat|body|ac|l|QgB7ge--5Gk|3
Deficit stiff-leg deadlift|bar|bc3||mfiSHxGdaIE|9
Deficit stiff-leg kettlebell deadlift|kb|bc3||99EiBbzllwE|9
Deficit sumo stance Romanian deadlift|bar|bc3||p3qlu8Ej7C4|9
Depth box jump|body|ac||f7Bf8oH7Jl0|9
Depth drop|body|9||GZLyZCqF8BQ|7
Depth jump|body|ac||GeN0S3XCZnM|7
Depth jump medicine ball chest toss|other|07||JBJOzN1dBZE|3
Depth to broad jump|body|ac||y7jslpiVKtc|9
Devil's press|db|ac5||zlqEtAUds-I|9
Diagonal shuffle steps|body|ac||gBpQjdN8iAc|28
Diamond plank|body|9|s|QwuX2sOYqkU|3
Diamond push-up|body|7||d-HOjHGRq-o|3
Diamond push-up with shoulder taps|body|52||b3smztClYWo|9
Dip bar knee tuck|body|07||_d2FzjVvjS0|3
Dip bar oblique raise|body|07||melXT0FWzrY|3
Dip machine|mach|705|||
Dip shrug|body|45||xqEH6Yej6ng|3
Dip support scapular push-up|body|07||XjgtsFXeOkk|9
Dip support tuck L-sit|body|07|s|luJZeOFxSDA|9
Donkey calf raise|body|e||XEZUIXn5mgc|1
Double arm plate Cuban press|other|52||4GeWS4lHGls|9
Double biceps curl to press|db|6||RT83xxBHSm8|9
Double bodyweight deadlift|body|bc3||d7CrbpGRKPg|22
Double dumbbell bent-over row isometric|db|216|s|_MNZu6gc40w|9
Double dumbbell hang muscle clean|db|cb4||4w3nINKZA0E|9
Double dumbbell hang muscle snatch|db|cb4||piYj3_dPwaE|9
Double dumbbell hang power snatch|db|cb4||M-438EMO32M|9
Double dumbbell hollow flutter|db|9|s|-Yed4q11zgY|9
Double dumbbell hollow hold|db|9|s|FZQ1cCkTKUM|9
Double dumbbell leg lowering|db|9||L45yqaTkP4I|9
Double dumbbell muscle clean|db|cb4||n_JGhqgOA7w|9
Double dumbbell overhead box step-up|db|ac|l|nn592wuJyc8|9
Double dumbbell overhead walk|db|ac|s|0vROE5lEbsE|9
Double dumbbell Pendlay row|db|216||KqtCVLqkwwo|9
Double dumbbell rack march|db|9||lQIWkiG2P-o|9
Double dumbbell scissor kick|db|9||GUDCwZCEnSg|9
Double dumbbell snatch|db|cb4||WILPdCTo-3w|3
Double dumbbell split clean|db|cb4||nwNd1xLj_8E|9
Double dumbbell sumo Cossack squat|db|dc|l|J3C7BW0S93o|9
Double dumbbell Turkish sit-up|db|95c|l|SreLOxzaIX4|9
Double dumbbell windshield wipers|db|9||DZF2Ro9w2II|9
Double gorilla dumbbell row|db|216||eYYwfpcEn0I|9
Double kettlebell alternating hang clean|kb|b6e|||
Double kettlebell bent-over reverse fly|kb|52||tTQ4weT6-pU|9
Double kettlebell burpee to clean|kb|cb4||BFADLPtA384|9
Double kettlebell clean|kb|cb4||sjLnvDTpRKc|3
Double kettlebell clean and jerk|kb|ac5||8g6sNShzelE|9
Double kettlebell deadlift|kb|bc3||EcVRwK6ytQQ|3
Double kettlebell hang squat clean|kb|cb4||6wyxpVY8PQ0|9
Double kettlebell high pull|kb|cb4||D98du9B2bgw|9
Double kettlebell hollow flutter kick|kb|9|s|d2OFWHYB1SU|9
Double kettlebell hollow hold|kb|9|s|5WV2pv3H-e0|9
Double kettlebell jerk|kb|5ea||6sbNXcg-R0Y|9
Double kettlebell overhead carry|kb|849|s|dwGP7RAYtxY|3
Double kettlebell overhead step-up|kb|ac|l|eKUmMljLcKw|9
Double kettlebell Pendlay row|kb|216||KoOmLu7ms1s|9
Double kettlebell rack hold|kb|59|s|LrVQ7o3ip70|9
Double kettlebell rotational press|kb|57||aiZbpNCEKfM|3
Double kettlebell shrug|kb|45||dB5Wxd_zS80|9
Double kettlebell snatch|kb|5cb||FSYKK_yVGYI|3
Double kettlebell split jerk|kb|57||6sbNXcg-R0Y|9
Double kettlebell squat clean|kb|cb4||G2_FlKOabu8|3
Double kettlebell straight-leg hip bridge|kb|c||pq9IBFcuQS0|9
Double kettlebell sumo deadlift|kb|bc3||0cloakbVBFU|3
Double kettlebell sumo squat|kb|ac||1bRlz1tYNg8|3
Double kettlebell swing high pull|kb|cb4||zfWpy9oMOqc|9
Double kettlebell windmill|kb|9cb|l|E6gpvI1pFnY|18
Double leg butt kick|body|acd|||
Double leg seated calf raise|body|e||W5FNgQSaDfU|9
Double pigeon|stretch|c|s|40J-8dwLLuY|3
Double push-up burpee|body|07||4ZKltPnLiW8|3
Double Russian kettlebell swing|kb|cb4||5Qn_Trd6wEM|3
Double single double jump rope|cardio|ac|m|oSdFqx_si7Y|3
Double under jump|cardio|ac||6E33M0eQtiY|3
Double unders|cardio|ac|m|RoDMjAJiICM|3
Down dog shoulder taps|body|52||2Eoc-5TMd_Q|9
Downward dog|stretch|3|s|iQaUD_hUauE|3
Downward dog push-up|body|07||DkwBz-sc1ZI|16
Downward dog to high plank|body|3|s|x2bgCg5Q0E0|16
Dragon flag|body|9||tZPHjcQNt0k|3
Drop push|body|057|||
Drop snatch|bar|cb4||H0ptr9Uia-c|3
Drop squat|body|ac||AhrRzPVLhTw|9
Drop to split|body|9||46g9VMhZzmw|7
Dumbbell 45 degree back extension|db|3||23fSmgqIcww|9
Dumbbell arm bar rotation|db|52||wn0xFO7DMlI|9
Dumbbell Arnold push press|db|57||GkWbNcSYL_M|9
Dumbbell bench press|db|057|p|ZaDlbm8E8Tg|3
Dumbbell bench press with neutral-grip|db|057||Q7omzf7Bt1I|3
Dumbbell bent shrug|db|45||5z7ZtboxbBY|10
Dumbbell biceps curl isometric carry|db|849|s|VIz9wEfChVs|9
Dumbbell Bulgarian split squat|db|ac|l|8kvZmrlOo2M|3
Dumbbell burpee box step over|db|a59||_iHN1LZaPHY|9
Dumbbell burpee deadlift|db|bc3||rV4jqEwBs64|3
Dumbbell burpee deadlift box step over|db|bc3||aJbmh8gyyls|3
Dumbbell burpee power clean|db|cb4||BHxOF6BmyZE|9
Dumbbell burpee to squat clean|db|cb4||ZCV7LWc2tFA|9
Dumbbell clean|db|be8||F6-7W1WaT4k|3
Dumbbell clean and jerk|db|ac5||1aGLUdG_Shs|1
Dumbbell clean and push jerk|db|ac5||olYaqKBXxb4|22
Dumbbell clean and split jerk|db|cb4||EO04OpExQTc|22
Dumbbell clean to press|db|cb4||_rsvqNCeGcQ|9
Dumbbell clean to windmill press|db|cb4|l|51EQ8A9nmQA|9
Dumbbell cross body carry|db|849|s|lVS0imYKJZ0|9
Dumbbell cross body drop lunge|db|ac|l|tcigGUI_Opg|9
Dumbbell cross body squat|db|ac||6-BRW0ske9E|9
Dumbbell cross body step-up|db|ac|l|kY3AoGkt3Rc|9
Dumbbell cross body walking lunge|db|ac||9AswQdF8Z04|9
Dumbbell crush grip bent-over row|db|216||v6upMFFeJgI|9
Dumbbell crush grip dead bug|db|9||sZFqBP82HMo|9
Dumbbell crush grip goblet carry|db|849|s|lqFRiZ2mLE0|9
Dumbbell crush grip hollow flutter|db|9|s|Btp-pKPfvEU|9
Dumbbell crush grip hollow hold|db|9|s|pMsSqyJlWhI|9
Dumbbell Cuban rotation|db|52||QXlEe-Jep1w|3
Dumbbell curl|db|68|p|l1tXK8CzxB4|3
Dumbbell curl and press|db|6||fJv_e-PR4Gk|7
Dumbbell curl in split squat|db|6|l|9g02rEomNbo|3
Dumbbell curl with iso hold|db|6|s|vS__NtouU34|3
Dumbbell curtsy squat|db|ac|l|zJFNfVM0hF8|3
Dumbbell curtsy squat from riser|db|ac|l|U3yIzLZB3qo|3
Dumbbell deadlift|db|bc3||zfuc5ynsTlc|3
Dumbbell deficit bench squat|db|ac||0xrsLn3wuVg|9
Dumbbell deficit push-up|db|07||LYWB-RgAKWU|9
Dumbbell deficit split squat|db|ac|l|5BeAV4SkrAQ|3
Dumbbell eccentric fly to press|db|07||BTEBvu6XWhU|3
Dumbbell face pull|db|52||nzTY7j9ocR8|10
Dumbbell facing burpee|db|a59||Y7R5b6DqE30|9
Dumbbell farmer's carry|db|849|s|K4R8uc1x_OA|3
Dumbbell floor crush press|db|07||148apBtmngY|3
Dumbbell floor press|db|705||jjlekYs1cfQ|3
Dumbbell fly|db|0|p|Z5tiomY67Mk|3
Dumbbell fly on floor|db|07||YZMUV5gI9pU|9
Dumbbell front foot elevated split squat|db|ac|l|OFmW8Re5Zos|3
Dumbbell front rack Bulgarian split squat|db|ac|l|RQVd4Jzwfxw|3
Dumbbell front rack carry|db|849|s|UY2PQeFFMmQ|9
Dumbbell front rack deficit split squat|db|ac|l|64pzc1ZUGBM|3
Dumbbell front rack drop lunge|db|ac|l|NvZsb9XMqqg|9
Dumbbell front rack kneeling squat|db|ac||6C8lm8-T5Ag|3
Dumbbell front rack reverse lunge|db|ac|l|Zv8CDt76v-o|3
Dumbbell front rack reverse lunge from riser|db|ac|l|R0ZWTXxVrd0|3
Dumbbell front rack single-arm deficit split squat|db|ac|l|xHVmVZjM0zk|3
Dumbbell front rack single-arm reverse lunge from riser|db|ac|l|3iDYFlZ9Lyg|3
Dumbbell front rack split squat|db|ac|l|Bf4HVTwMjkc|3
Dumbbell front raise|db|5|p|E-E0EqERFBg|3
Dumbbell front squat|db|ac||MJao9o7ROs0|1
Dumbbell full raise|db|5||twHXkOC_RBU|9
Dumbbell glute bridge|db|c||54NBNHe-6Ko|16
Dumbbell goblet Cossack squat|db|dc|l|qxb36LOiBsc|9
Dumbbell goblet curtsy lunge|db|ac|l|h-JJzoLXg7w|9
Dumbbell goblet cyclist squat|db|ac||5eUMNlQhohs|9
Dumbbell goblet forward lunge|db|ac|l|Q2ELBxwUp28|9
Dumbbell goblet kickstand pistol squat|db|ac|l|IeTKs0hTZB8|9
Dumbbell goblet reverse lunge|db|ac|l|pDA738FZsuk|9
Dumbbell goblet step-up|db|ac|l|Fx9Ie_kjcWc|9
Dumbbell goblet walking lunge|db|ac||xHNhB7o1ooc|9
Dumbbell good morning|db|bc3||DtWIjW8-LPs|9
Dumbbell halo|db|52||61F3dwJFv_U|9
Dumbbell hammer curl|db|6|p|RIEMoYL_h1Y|3
Dumbbell hang clean|db|cb4||eqWXWX7O4DI|3
Dumbbell hang power clean|db|cb4||myc1taX-uBs|22
Dumbbell hang power clean and jerk|db|ac5||ITM6CuqXUqc|3
Dumbbell hang power clean and push press|db|ac5||ZyXPCCYoTFk|3
Dumbbell hang power snatch|db|cb4||JXNPBnzBCt0|22
Dumbbell hang squat clean thruster|db|ac5||HosErssCU_s|3
Dumbbell high pull|db|cb4||o0KJD3Xn3fc|3
Dumbbell hip thrust|db|c||AST7QBys6U4|3
Dumbbell hollow rock|db|9||0qCuqaf8pjg|9
Dumbbell incline shoulder raise|db|57|||
Dumbbell incline skull crusher|db|7||G4Vdjr-byjE|3
Dumbbell jump lunge|db|ac|l|RowB8SxnTyA|9
Dumbbell jump squat|db|ac||XOTO2qWRy9U|1
Dumbbell Kang squat|db|bc3||uLK9hUozBrM|3
Dumbbell knee over toe split squat|db|ac|l|mHudOxMarZk|3
Dumbbell lateral lunge|db|dc|l|XOsbxyvCdd4|16
Dumbbell lateral raise|db|5|p|8aUc9snLOxU|3
Dumbbell lateral squat|db|ac||18L7Q2pTnDg|16
Dumbbell lateral step-up|db|ac|l|XXe2xmBIp4k|16
Dumbbell lateral to front raise|db|5||bzI-XoUgQMU|7
Dumbbell lean shrug|db|45||GH_l85Ky3vA|10
Dumbbell leg curl|db|b||I_76ClIR8z8|3
Dumbbell low hold Cossack squat|db|dc|ls|k4p89WEkl58|9
Dumbbell lunge|db|aec|pl|9gglI77Kzq8|3
Dumbbell lying pronation|db|8||M_pkj9o2cnM|0
Dumbbell lying single-arm rear lateral raise|db|52|l|WtC-HSDKPHM|12
Dumbbell lying supination|db|8|||
Dumbbell meadow row|db|216||VpzKTWJy7Gs|9
Dumbbell mixed rack overhead squat|db|ac||o2jT23GRegw|9
Dumbbell mixed rack suitcase step-up|db|ac|l|H-0LXpoMptQ|9
Dumbbell narrow-grip push-up|db|07||0ZqiEEPiCU4|9
Dumbbell neutral-grip floor press|db|07||oqnNivBhveM|3
Dumbbell offset push-up|db|07||a7WYzz1sjTo|9
Dumbbell overhead Bulgarian split squat|db|ac|l|gyZOOdHLlUk|3
Dumbbell overhead carry|db|849|s|u2zEzUeOI-o|7
Dumbbell overhead lunge|db|ac|l|c-4dfhO8QTw|3
Dumbbell overhead reverse lunge|db|ac|l|qjKCu5K0qeY|3
Dumbbell overhead split squat|db|ac|l|c9SSkKRR_fc|3
Dumbbell overhead triceps extension|db|7||a9oPnZReIRE|3
Dumbbell overhead walking lunge|db|ac||Q1UiU4LKrNQ|3
Dumbbell plank|db|9|s|j-o_S3sCnaU|9
Dumbbell power clean|db|cb4||G8a_998VEE8|3
Dumbbell power snatch|db|cb4||3mlhF3dptAo|22
Dumbbell preacher curl|db|6||zuEfTs3R3yo|3
Dumbbell press in squat|db|ac||Mkq2W1GOr_U|7
Dumbbell pullover|db|10|p|CSkSflHdC3A|3
Dumbbell push jerk|db|57||I5tgs9BwQns|3
Dumbbell push press|db|57||oGw5Udj0uTo|3
Dumbbell push-up|db|07||VrSGEXrwZAc|3
Dumbbell quadruped crawl|db|9|s|sxw6lk2G16k|9
Dumbbell rack kickstand squat|db|ac|l|xXYVPaCRhMg|9
Dumbbell raise|db|56|||
Dumbbell rear delt row|db|52||_7HxzVHMqIQ|7
Dumbbell reverse curl|db|68||hUA-fIpM7nA|3
Dumbbell reverse lunge|db|ac|l|Q2k3kYbtOcI|3
Dumbbell reverse lunge from riser|db|ac|l|bwzHxx3Aorc|3
Dumbbell reverse-grip preacher curl|db|6||a-_p33mGtsQ|3
Dumbbell rolling triceps extension|db|7||pPQx2EKdKrA|3
Dumbbell Romanian deadlift|db|bc3|p|6USOovx8pYI|3
Dumbbell rotational shoulder press|db|57||MywS8k5oVQA|1
Dumbbell row|db|216|p|aVH_cG4UISc|3
Dumbbell row to reverse fly|db|52||o8x-WppEits|3
Dumbbell Russian step-up|db|ac|l|3P3_u2sVJdM|3
Dumbbell Russian twist|db|9||yRZeg4v59Zw|9
Dumbbell scaption|db|54||N3P7rp7bCYc|11
Dumbbell seated box jump|db|aec||uozrKs3YPAI|0
Dumbbell seated good morning|db|bc3||mjMGaJGgIyo|9
Dumbbell seated overhead triceps extension|db|7||dxdr8iSRLA8|3
Dumbbell seated single-leg calf raise|db|e|l|_3l43m-1Gew|0
Dumbbell shoulder press|db|57||0JfYxMRsUCQ|1
Dumbbell shrug|db|4|p|_t3lrPI6Ns4|10
Dumbbell side bend|db|9|l|UUQHeBRE_Wo|1
Dumbbell side plank hip taps|db|9|l|N5efDiQHzro|9
Dumbbell single-arm Arnold Z press|db|57|l|T8z1jDqVNZo|9
Dumbbell single-arm deficit split squat|db|ac|l|udthZswgfIc|3
Dumbbell single-arm front rack lunge|db|ac|l|LwivppMIBs4|3
Dumbbell single-arm front rack reverse lunge|db|ac|l|Er9p1Lg8WFQ|3
Dumbbell single-arm lunge|db|ac|l|UXShmZQs5nQ|3
Dumbbell single-arm overhead lunge|db|ac|l|b5LGhv3B2us|3
Dumbbell single-arm overhead reverse lunge|db|ac|l|qXfx8Iij3xo|3
Dumbbell single-arm overhead walking lunge|db|ac||zgsFJsq0Wpo|3
Dumbbell single-arm reverse lunge|db|ac|l|RmVIpd9kBBM|3
Dumbbell single-arm upright row|db|564|l|kSrITY6J7qo|9
Dumbbell single-arm Z press|db|57|l|jHvwOe5J45k|3
Dumbbell single-leg glute bridge|db|c|l|0UZXLuSQAvc|9
Dumbbell single-leg Romanian deadlift|db|bc3|l|pJewPISyHjw|3
Dumbbell single-leg single-arm Romanian deadlift|db|bc3|l|mEoAgOIjOXI|3
Dumbbell single-leg standing calf raise|db|e|l|KcTEGifMTDY|3
Dumbbell skull crusher|db|7||jO2Jl9eZpXk|3
Dumbbell snatch|db|cb4||xA_DpewzL7c|3
Dumbbell snatch to windmill|db|cb4|l|zWVxaE8ijTQ|9
Dumbbell spider curl|db|6||kF6UsS3ZXo0|7
Dumbbell split jerk|db|57||KpE5v62Qnbk|22
Dumbbell sprawl|db|a59||05Cu4ahAD8A|9
Dumbbell squat|db|aec||v_c67Omje48|1
Dumbbell squat clean thruster|db|ac5||G-NJu-7qm74|3
Dumbbell squat snatch|db|cb4||etK3OPjM3S4|22
Dumbbell squat thrust|db|ac||xEdDEpm4baI|16
Dumbbell squat to box|db|ac||TSY9KaISPAQ|16
Dumbbell star plank|db|9|s|lkxFVDi4jXw|9
Dumbbell star plank rotations|db|9||BWkg7mMR0lo|9
Dumbbell step-up|db|aec|pl|Zp7RG4jFScw|3
Dumbbell step-up into curtsy lunge|db|ac|l|DlDmYVzsmz8|16
Dumbbell straddle Z press|db|57||ELXpriuwkQQ|16
Dumbbell straight-leg hip lift|db|c||TC9IrWrfkEU|9
Dumbbell suitcase drop lunge|db|ac|l|XFDJuLiZoXM|9
Dumbbell suitcase split squat iso|db|ac|ls|YWt9mx1R1OE|9
Dumbbell suitcase split stance isometric|db|9|ls|As_fYrUAo5w|9
Dumbbell sumo deficit squat|db|ac||0XtCtWGKeQ4|3
Dumbbell sumo Romanian deadlift|db|bc3||vhzc6g4Acq0|3
Dumbbell sumo squat|db|ac||vBA3vyOxJv0|3
Dumbbell sumo squat jump|db|ac||un3hVPylim0|9
Dumbbell swing|db|cb4||7J52EDveINc|9
Dumbbell three point elbowing row|db|216||H6ZBK1lK6Kg|3
Dumbbell three point row|db|216||iLhwICt4R9A|3
Dumbbell three point row to reverse fly|db|52||JGrsgPGtrNw|3
Dumbbell thruster|db|ac5||sLIswEpOHng|3
Dumbbell triceps kickback|db|7|p|792uGH9RgfU|7
Dumbbell upright row|db|45||Ub6QruNKfbY|10
Dumbbell walk over push-up|db|07||T6bHrZ8tvGk|9
Dumbbell walking lunge|db|ac||u_PXDFijuSo|3
Dumbbell weighted bench dip|db|7||O98k_CC69Lk|9
Dumbbell windmill|db|9|l|EVLXzqAzAHI|9
Dumbbell windmill press|db|9|l|G3_HCIAOjgQ|9
Dumbbell wrist curl|db|8||VGkF2NTtao0|7
Dumbbell wrist extension|db|8||kqjHELzVjxQ|7
Dumbbell Z press|db|57||LYLlIFRh0F8|3
Dumbbell Zercher good morning|db|bc3||Ly63Qhoc1Xg|9
Dumbbell Zercher reverse lunge|db|ac|l|RIE1v1dB9NA|9
Dynamic adductor stretch|stretch|dc|s|PQ52d6-bnpE|9
Dynamic back stretch|stretch|1|s|iWhJw5UQu48|0
Dynamic chest stretch|stretch|02|s|B9RMbI4KXxg|0
Eccentric dragon flag|body|9||rNpwcQuF0sQ|3
Eccentric leg curl on roller|body|b||2yK1tPtPHEA|3
Eccentric only shrimp squat|body|ac|l|LtkbQ14ahyM|3
Eccentric only split squat|body|ac|l|JI2xLiMMGns|3
Eccentric parallette handstand push-up|body|57||2vxkWqpYcCA|3
Eccentric pistol|body|ac|l|ppuiW52oQZM|3
Elbow circle|stretch|54||YT4dVb3XNfg|19
Elbow plank cable row|cable|29||QH67DJaEOvM|3
Elbow plank push-up|body|07||-HNQWGTf0zw|9
Elbow supported leg lifts|body|9||BMoBS2wJp6w|9
Elbow supported single-arm cable curl|cable|6|l|2kbRl2Row9w|3
Elbow to foot lunge|body|ac|l|hwHVwHoUrdY|17
Elbow to knee|body|9||FcjwuLMdGyM|20
Elbow to tall plank|body|9|s|Uv_H1aNW9RA|9
Elbows back stretch|stretch|05|s||
Elevated back lunge|bar|acb|l||
Elevated cable row|cable|124|||
Elevated Cossack squat|body|dc|l|0pZo_i9y-Nc|3
Elevated deadlift|bar|bc3||KHp3yY6dSPs|22
Elevated pigeon|stretch|c|s|nil6JxS4h0o|9
Elevated pigeon good morning|stretch|c|s|FcBujZPbMiE|9
Elevated plank|body|9|s|BykSDyZPTC8|9
Elevator supine toes to bar|body|9||QNAM7fTDsTE|9
Elliptical|cardio|ac|pm|psRxzg77gos|3
Extended leg crab walk|body|ac|s|pRtD710EeCI|9
Extended side plank cable row|cable|29|l|nd05ExPCjBE|3
Extended wall plank|body|9|s|tAdFP0hEhFg|9
External rotation|db|5||t5Ft8OMG_D8|3
External rotation with band|band|5||aePkwVQ1yLw|7
External rotation with cable|cable|5||LpNgc6Vx4iY|1
EZ bar curl|bar|6|p|-gSM-kqNlUw|3
EZ bar curl wide-grip|bar|6||EK747VC37yE|10
EZ bar incline skull crusher|bar|7||qZ1xBZ5IEQc|3
EZ bar overhead triceps extension|bar|7||4cyuRRV1U1c|9
EZ bar preacher curl|bar|6||dgaJQXa0kbg|3
EZ bar pullover|bar|10||PRzfUz1k_0s|3
EZ bar reverse-grip preacher curl|bar|6||-wTkUOLC8Uo|3
EZ bar skull crusher|bar|78|p|eluOhtYkm-0|3
EZ bar underhand front raise|bar|5||87pZAbYjXc4|10
EZ bar upright row|bar|45||MUqrfYKusWo|16
EZ triceps pushdown|cable|7||6Hf_qDm5xDc|7
Face pull|cable|52|p|UnSEJGBotEM|7
False grip hang on rings|body|81|s|RBovKwGAiao|3
False grip ring row|body|216||-r3HGqNpzT4|9
False grip strict ring pull-up|body|16||rlM91t73P_c|9
Farmer's carry|other|849|ps|vW81EITekU0|3
Farmer's carry with kettlebell|kb|849|s|JgiEIPi7g7Y|16
Farmer's march|other|849|s|ivkzvuoVCgs|9
Farmer's press|other|849||WaJE2R_JOaQ|3
Fast skipping|body|acd|||
Fatbell front rack squat|other|ac||2rPlM2TVPhQ|3
Fatbell goblet squat|other|ac||Q-d5RzSjSRk|3
Fatbell thruster|other|ac5||2I6E9MrWSTk|3
Feet band dead bug|band|9||SVRYIw-Nmfo|3
Feet elevated barbell glute bridge|bar|c||N7hhxhqtu7Q|9
Feet elevated bench dip|body|7||sgnN2k1V4Gg|9
Feet elevated body row|body|216||WAwQGinIxXk|9
Feet elevated dumbbell glute bridge|db|c||LAQ5fjPWr2g|9
Feet elevated dumbbell hip thrust|db|c||JJZ3tXTPTHA|9
Feet elevated glute bridge|body|c||x2vugJd_P3g|16
Feet elevated hip thrust|body|c||wEwo8YOO4ZE|9
Feet elevated in rings plank|body|9|s|3JtmuKA1Tgg|9
Feet elevated kettlebell push-up|kb|07||kw3ht7nZbXs|9
Feet elevated parallette plank|body|9|s|EqHV7OfOCII|9
Feet elevated parallette push-up|body|07||uDGybHHoNms|9
Feet elevated plank|body|9|s|HQs3RnPptqM|9
Feet elevated plank shoulder tap|body|52||_Jv8wBvoIiA|9
Feet elevated ring row|body|216||ckj6afx-W-g|9
Feet elevated ring row hold|body|216|s|uTHxDfjq5hE|9
Feet supported passive hang|body|81|s|bzV7KRYAtOg|9
Finger curl|bar|8||mp61xNRZcrk|21
First pull squat|body|ac||blybZk7e44E|7
Flat bench cable fly|cable|0||YJNzHpOp30M|3
Flat bench cable fly press|cable|07||ZDAjepoGXKc|9
Flat bench leg pull-in|body|9||MNzah14cDf0|0
Flat foot sled push|mach|ac|s|zJWfZFh9Iw0|3
Floor bow|stretch|9|s|54QXoe71CVw|3
Floor lying plate pullover|other|10||TOqXbBBOuws|9
Floor press|bar|705||YdiVxhxufG8|3
Floor press with chains|bar|705||zFwKdeMATpU|12
Floor wiper|body|9||Q8-4niyHhQs|7
Flutter kick|body|cb|s|5V4CETRga4E|3
Foot elevated Cossack squat|body|dc|l|vklMz2VS6ug|9
Foot elevated goblet Cossack squat|kb|dc|l|yq7HQTrgJ2o|3
Foot elevated hamstring stretch|stretch|b|s|Vo8_rq_yFfE|9
Foot elevated landmine Cossack squat|bar|dc|l|LvHe46Ww6zk|9
Foot elevated single-leg glute bridge|body|c|l|oO-9fCa6hjQ|9
Foot foam rolling|stretch|e|s||
Forearm plank knee to elbow|body|9||A_JgZzr6o-k|9
Forearm plank rotation|body|9||xm5BmytAQnM|9
Forward drag with press|body|0ec|||
Forward lunge on slider|body|ac|l|29nQwCU6PZ8|3
Forward lunge to reverse lunge|body|ac|l|ZNVaG1qOH7A|9
Forward roll from support|body|9|s|xF8ptIfnfBo|22
Forward shoulder wall circle|stretch|9||dKSW3rx96Pc|9
Forward weighted scapular circle|stretch|52||giBkvVUHKos|9
Four point kneeling dumbbell row|db|216||3JsfLRAELLI|9
Frankenstein walks|body|ac||m7hQ3TH3mes|16
Freestanding handstand hold|body|57|s|nDY1jlI8k6U|3
Freestanding handstand push-up|body|57||aAErmRDDJKY|22
Frog|stretch|dc|s|GmRzpy-qcFc|3
Frog crunch|body|dc||SHtVTuS8c1Y|9
Frog hop|body|aec|||
Frog pump|body|c||hARsm2PT7dQ|3
Frog pump with dumbbell|db|c||P9_CmbujflM|3
Frog sit-up|body|9||WpmHAYhbfoI|0
Front cable raise|cable|5||DIO41FIMZrw|3
Front cone hop or hurdle hop|body|acd|||
Front foot elevated split jump|body|ac||suC_M5HqOeo|9
Front leg raise stretch|stretch|b|s||
Front plate raise|other|5||v7tac1hXOfU|9
Front rack barbell carry|bar|849|s|BwhnfxrKvaQ|3
Front rack box squat|bar|ac||chQsySuMaEA|3
Front rack Cossack squat|db|dc|l|gekuH5N2Hvc|3
Front rack curtsy squat|db|ac|l|FObukVtvHtY|3
Front rack drop lunge|kb|ac|l|0mODdhAljs8|9
Front rack dumbbell cyclist squat|db|ac||K74JNumtR40|3
Front rack dumbbell jump squat|db|ac||VL1i2znKxto|9
Front rack dumbbell step-up|db|ac|l|RZ3L3Dg-tFk|3
Front rack dumbbell wall sit|db|ac|s|DfMTpclAaSA|3
Front rack hold|db|59|s|W3AZBolho8w|9
Front rack kettlebell carry|kb|849|s|0OzaglIheOc|3
Front rack kettlebell cyclist squat|kb|ac||gdjh0kk2Eug|3
Front rack kettlebell hold|kb|59|s|2W87XHdiZJg|3
Front rack kettlebell squat|kb|ac||OCTkFBXqsnw|3
Front rack kettlebell step-up|kb|ac|l|oyv_mcHdcQs|3
Front rack lunge|db|ac|l|gMcGJbHOJto|9
Front rack squat to box|db|ac||TFFE9DEkdnM|3
Front rack walking lunge|db|ac||mP8o8EcAt0Q|9
Front rack yoke hold|bar|849|s|b1XDsHVZL48|3
Front rack yoke walk|bar|849|s|ZcKj3eGJ6UM|3
Front raise and pullover|bar|10||X_eGLtiWZSs|0
Front squat|bar|ac|p|ddJklKFk2yg|3
Front squat - jerk|bar|57||nbvtR-GgPRA|7
Front squat hold|bar|ac|s|fYsmmFJ_1gg|9
Front step jumping jacks|body|a59||nYrtx_BUwdw|9
Garhammer raise|body|9||dklH2o2SWXU|3
GHD back extension|body|bc3||ivDB23Kcv-A|22
GHD dumbbell snatch|db|cb4||Qm2uvE_c8Pk|22
GHD hip and back extension|body|bc3||QdCzafAXJhY|22
GHD hip extension|body|c||yNvAeCrTFuk|3
GHD hip extension with dumbbell|db|c||iy0p2Lb3sBE|9
GHD hip hinge|body|bc3||oMhyEVDGGys|9
GHD oblique hold|body|9|s|RGf5f2GKMhA|3
GHD rotating sit-up|body|9||PG1eeMd9I6o|7
GHD Russian twist|body|9||IB5jHPLjj3M|7
GHD side crunch|body|9||wi6YprZOBjs|3
GHD sit-up|body|9||oOhLkYfZO_8|3
GHD sit-up hold|body|9|s|yKz7ByO4PQc|3
GHD sit-up Russian twist|body|9||tYPr58sBaMc|7
Gironda sternum chins|body|162||u3m3amlgj5I|0
Glute bridge|body|c|p|szgXdRA2R6Y|3
Glute bridge adductor squeeze|body|dc||MAO-LpxZafc|9
Glute bridge dumbbell bench fly|db|07||AJnIGL_AImY|9
Glute bridge dumbbell bench press|db|07||pwfamQjxnbQ|3
Glute bridge dumbbell floor press|db|07||5bM4JL4Xlio|3
Glute bridge hold|body|c|s|jBBvHoZ2yMA|9
Glute bridge kettlebell floor press|kb|07||PCjB_YZQn_Q|9
Glute bridge march|body|c||Zxhh7s-z1kI|9
Glute bridge rollouts|body|c||3TMNhXlpHu4|1
Glute bridge single-arm floor press|bar|07|l|yAbLFizN8wc|9
Glute bridge with knees band|band|c||GaxOodE1Irk|3
Glute ham raise|mach|bec||HOwIfNzumPE|3
Glute kickback|body|cb||BNDw4ciQoQI|17
Goblet band cyclist squat|band|ac||hkOaZvMP7hU|9
Goblet band Spanish squat|band|ac||vaE51hp8oD0|9
Goblet box pistol negatives|kb|ac|l|9cR6OHwYCdQ|9
Goblet box step-up|kb|ac|l|ci0s9-U1S50|9
Goblet cable front foot elevated split squat|kb|ac|l|adGM191e6Vk|3
Goblet cable reverse lunge|kb|ac|l|yeYFtxVmuwk|3
Goblet cable split squat|kb|ac|l|wxLTjqj4bw8|3
Goblet carry|kb|849|s|m1asi2vwlwA|3
Goblet clean|kb|cb4||qmKmyzT19ZY|9
Goblet clean to reverse lunge|kb|cb4|l|WJimwCzD4yA|9
Goblet Cossack squat|kb|dc|l|rSaWYv37zzE|3
Goblet Cossack squat isometric|kb|dc|ls|USuKM9LK4e8|9
Goblet curtsy squat|kb|ac|l|7ptRZXL5MBs|3
Goblet cyclist Bulgarian split squat|kb|ac|l|M9AJ8e8jK8U|9
Goblet deficit split squat|kb|ac|l|1lTh_YY1fic|9
Goblet drop squat|kb|ac||YBjykLHisVM|9
Goblet good morning|kb|bc3||Hoapumvdu5A|3
Goblet good morning hold|kb|bc3|s|dwB4vJnAfZ4|9
Goblet half squat isometric hold|kb|ac|s|DG8qFsnzz3s|9
Goblet heel sits|kb|9||WNKiVHo6sUU|9
Goblet hollow flutter kick|kb|9|s|MIkdg9yHd0s|9
Goblet jump lunge|kb|ac|l|16jRcbQOYvQ|9
Goblet jump squat|kb|ac||k4uyrT7Lvl4|9
Goblet Kang squat|kb|bc3||HxlCRtu9nbI|3
Goblet kickstand pistol squat|kb|ac|l|Lzaom8yZHmI|9
Goblet knee over toe split squat|kb|ac|l|9b4Aatm0Wvo|3
Goblet landmine press|bar|57||Q1300HvQr8Q|9
Goblet landmine row|bar|216||fzDlB_l0QYA|9
Goblet lateral box step-up|kb|ac|l|CjjkLo9rVik|9
Goblet lateral lunge|kb|dc|l|SjwHPO3U3aw|9
Goblet lunge|kb|ac|l|HNvQcByXFi4|3
Goblet overhead split squat|kb|ac|l|Xmx4jDcMKOM|9
Goblet pistol squat|kb|ac|l|JS5HxlkWZzU|9
Goblet press|kb|57||5VpbbzTjjMk|9
Goblet reverse lunge|kb|ac|pl|s5w0EOsU7e8|3
Goblet reverse lunge from riser|kb|ac|l|HGVTcipgrK0|3
Goblet Romanian deadlift|kb|bc3||KgHs3qeKQ3E|9
Goblet Russian step-up|kb|ac|l|RZsegx5MjMg|3
Goblet shrimp squat|kb|ac|l|X0MD1yHMGMI|3
Goblet single-leg ball wall sit|kb|ac|ls|jM50SQGN-Ak|9
Goblet split squat|kb|ac|l|Q3fWgSXeQMU|9
Goblet squat hold|kb|ac|s|e-v7M_y9Q58|9
Goblet squat to medicine ball|kb|ac||LU2UK-35LLE|3
Goblet switch lunge|kb|ac||Mt3BIjYU85M|9
Goblet walking lunge|kb|ac||oV97EckMQlo|3
Goblet wall sit|kb|ac|s|RUKZuHApctA|9
Good morning|bar|b9c|p|2k5W4PTlCDw|3
Good morning into squat|bar|bc3||VZObelUFlWM|3
Good morning jump|bar|bc3||uiKGpJVpMN8|9
Good morning off pins|bar|b9c|||
Good morning pull|bar|bc3||y3EthTepfn8|7
Gorilla burpee|body|a59||PIQzaXSZO5M|9
Gorilla chin crunch|body|961|||
Gorilla dumbbell elbowing row|db|216||mi8KqmIOV-U|9
Gorilla walk|body|ac|s|D3OJnga9Du4|9
Groin and back stretch|stretch|d|s||
Groiners stretch|stretch|d|s||
Hack deadlift|bar|bc3||wXmv4crntw8|4
Hack squat|mach|aec|p|sw-5KcVZVk8|3
Half pigeon|stretch|c|s|Zmqtusy8diQ|3
Half push-up isometric|body|07|s|SmSAIz8uRIw|9
Half push-up plank|body|07||1TqU0Onl1Y8|9
Half saddle stretch|stretch|a|s|UEwIxL5rlsA|9
Half split hip hinge|body|bc3||6VSkokcHyVM|9
Half squat lateral step|body|ac||5vT6we91-As|9
Half squat lateral walk|body|c|s|Wm0aZBbgbE0|9
Half-kneeling adductor rock|body|dc|l|p7nB9K2d5Wg|7
Half-kneeling alternating cable overhead press|cable|57||XmCyxJ2HGXM|3
Half-kneeling alternating kettlebell press|kb|57||0j_VPaODOYU|3
Half-kneeling band chop|band|9|l|sCmzOGAmTnk|16
Half-kneeling band press|band|57|l|sqzlS1VR_r0|16
Half-kneeling band pull apart|band|52|l|phalSoaFhPo|9
Half-kneeling band row|band|216|l|Ti5vPjiSeR4|9
Half-kneeling bodyweight windmill|body|9|l|U80UDx_wUaE|9
Half-kneeling Bradford press|bar|57|l|wbkr8TZggRc|9
Half-kneeling cable chest press|cable|07|l|okJtOXvv9gA|3
Half-kneeling cable overhead press with bar|cable|57|l|_3GUITzvkgM|3
Half-kneeling cable Pallof press|cable|9|l|7JBR6JGE1hY|3
Half-kneeling cable row|cable|216|l|ZFLrj2xcGZc|9
Half-kneeling chop|cable|9|l|Nua0z-MYXm4|16
Half-kneeling chop and lift|cable|9|l|HYpcJPGYO6w|16
Half-kneeling crush grip dumbbell curl|db|6|l|rQx7ovvp-5E|9
Half-kneeling double dumbbell Arnold press|db|57|l|iC989tu4G5E|9
Half-kneeling dumbbell chop and lift|db|9|l|zNEogdNVkx4|9
Half-kneeling dumbbell press|db|57|l|8xpPfUegY1k|3
Half-kneeling dumbbell windmill|db|9|l|c0LP3YIO4vY|9
Half-kneeling dumbbell windmill press|db|9|l|uOSMCHiyjxw|9
Half-kneeling goblet landmine press|bar|57|l|zp5swqXLmc8|9
Half-kneeling goblet press|kb|57|l|HxUqNVLonWs|9
Half-kneeling hamstring stretch|stretch|b|ls|jp3xhGKg_JY|9
Half-kneeling hip flexor stretch|stretch|a|ls|I27Bl82RWgc|16
Half-kneeling kettlebell chop and lift|kb|9|l|brsioyGafLA|9
Half-kneeling kettlebell halo|kb|52|l|A2jT86tgnII|9
Half-kneeling kettlebell horn curl|kb|6|l|iwRRckk8aSg|9
Half-kneeling kettlebell press|kb|57|l|Qf_czCGqu-8|3
Half-kneeling kettlebell triceps extension|kb|7|l|JQkY_um0eQY|9
Half-kneeling lift|cable|c|l|5LirMz2AhM4|16
Half-kneeling single-arm Arnold press|db|57|l|kX1oAGdEZfM|9
Half-kneeling single-arm band press|band|57|l|4jic_tCxEJM|9
Half-kneeling single-arm cable chest press|cable|07|l|5k2Bz_XR37U|3
Half-kneeling single-arm cable overhead press|cable|57|l|6D-O-DfcfmY|3
Half-kneeling single-arm landmine press|bar|57|l|THlCDeLL0HQ|16
Half-kneeling single-arm overhead press|bar|57|l|lmN5O_2q8vE|16
Hammer grip parallette push-up|body|07||9HXKSYbubU4|9
Hammer low row|mach|216||opjbouBmUWg|10
Hammerhead curl|bar|6||1Q-p6m8Vw-M|7
Hamstring bridge|body|b||iHun-DVOzNI|7
Hamstring foam rolling|stretch|b|s||
Hamstring plank|body|b|s|mhX2IXOMd0Q|9
Hamstring stretch|stretch|b|s|dmwQg2djOOM|17
Hamstring walkout|body|b||jQ9BcglfyVo|3
Hand release burpee|body|a59||vuu55F2F6G4|3
Hand release burpee over rower|body|a59||ESSsSOLVatA|9
Hand release push-up|body|07||d9kSYkIaTyc|3
Hand release T push-up|body|07||zmwM3RFpSFk|3
Hand to hand wrist circle|stretch|8||jxcIIpyiD34|9
Hands on bench narrow-grip push-up|body|07||RhaF5135D9Q|9
Hands overhead split squat|body|ac|l|7n8weoC4J_s|9
Handstand|body|57|s|yD9F477eZUA|22
Handstand push-up|body|57||dPeq7QFgIH0|4
Handstand push-up negatives|body|57||c4nOG9FXEGI|9
Handstand walk|body|57|s|02bLPhaF_z4|3
Hang clean|bar|ae8||0u97BVlVib0|3
Hang clean and push jerk|bar|ac5||KBpys4KTG5Q|22
Hang clean deadlift|bar|cb4||BiXEFSEaw88|7
Hang clean high pulls|bar|cb4||hQ6MW_eeTBI|9
Hang clean pull|bar|cb4||FZaEqAAzH4Y|7
Hang double dumbbell snatch|db|cb4||9rmbaCNcEYg|3
Hang dumbbell snatch|db|cb4||D5Ig0wnaw4o|3
Hang muscle clean|bar|cb4||IwzBi9KL6Y0|3
Hang muscle clean to press|bar|cb4||2ssdWO6eOck|9
Hang muscle snatch|bar|cb4||0RuPWHG-ju4|3
Hang power clean|bar|cb4||5xVcZOPywNI|3
Hang power snatch|bar|cb4||MIj0mLETgVA|3
Hang snatch|bar|b9e||8HLVc0vP-a8|3
Hang snatch deadlift|bar|cb4||n2L4TalbMmE|7
Hang snatch pull|bar|cb4||LNiKFlTYc4g|7
Hang squat clean thruster|bar|ac5||8DApihgXzGk|3
Hanging bar good morning|bar|b9c|||
Hanging knee raise|body|9|p|RD_A-Z15ER4|10
Hanging knee raise straight-leg lower|body|9||58YjybxPRas|9
Hanging L-sit|body|9|s|rM8Tm6mcXQM|9
Hanging L-sit flutter kick|body|9|s|B4HbKc05yOA|3
Hanging leg raise|body|9|p|PjlPiVTtWA4|7
Hanging oblique circle|stretch|9||P41rJwbxpeE|9
Hanging oblique raise|body|9||sqDdHFC1KYk|3
Hanging pike|body|9||wVRlRmGsZ2w|1
Hanging scapular circle|stretch|52||0DnSDxPYa1Y|9
Hanging single-leg raise|body|9|l|Rbn8xB9wdbo|16
Hatfield squat|bar|ac||qwxnNDzaGBE|7
Head supported rear delt row|db|52||ZwuKoFW3958|7
Headstand|body|52|s|girbpaOWZIk|3
Heaving snatch balance|bar|a98||PzSdhni4U-o|3
Heel elevated Cossack squat|body|dc|l|pvSXwi33Woc|9
Heel elevated squat hold|body|ac|s|hyvVtIXfgAo|9
Heel sit goblet press|kb|57||wrCd3yiCErA|9
Heel sit kettlebell twist|kb|9||e01ojX74WF8|9
Heel sit single-arm kettlebell press|kb|57|l|BpWR5NgcdeY|9
Heel sits|stretch|9|s|hUFE3sZytGo|9
Heel tap lateral box step down|body|9||cSrZDrgXsGI|3
Heel taps|body|9||5HdJ7_aL0mA|9
Hex press|db|07||x5QYuXS8z9k|7
High bar back squat|bar|ac||L4LJs0VFo9w|17
High cable curl|cable|6||AcEgxyKpcU8|0
High cable side bend|cable|9|l|tHD9_l-eBvg|3
High kick|body|9||qzQ5qn6IWmM|1
High knees|body|abe|||
High knees jump rope|cardio|ac|m|7XsR5cVs9zA|9
High plank|body|9|s|1YfVEMsovOo|3
Hike kettlebell snatch|kb|cb4||63d8GMBIUyY|9
Hiking|cardio|abe|m||
Hill sprints|cardio|ace|m||
Hip abduction machine|mach|c|p|pVGCaMmxuEg|3
Hip adduction machine|mach|dc|p|3DaEZ0Er6cU|3
Hip CARs|stretch|c||2mY_PkJ4Hl4|3
Hip circle prone|stretch|cd|||
Hip circle rotations|body|9||9crrMNORpGw|9
Hip extension with band|band|cb||pdP0uJXvc44|3
Hip flexion with band|band|a|||
Hip lift with band|band|ceb|||
Hip raise|body|5||UPcXgTL09lU|17
Hip stretch with twist|stretch|9|s|e24xjZUr9iY|1
Hip thrust|body|c|p|XbIKVSp0Fm0|3
Hip thrust machine|mach|c||rPN8AFz-PVc|3
Hip thrust with chains|bar|c||HskLs9wH6_I|16
Hollow back press|body|9||ql8zA6sEq6U|22
Hollow body barbell floor press|bar|07||-9lBvg4J3eg|9
Hollow body dumbbell floor press|db|07||hcuS6t9tUM0|9
Hollow body dumbbell pullover|db|10||ZDW91KJTToM|9
Hollow body flutter kick|body|9|s|-UVAa92y1r4|9
Hollow body kettlebell bench press|kb|07||YX5kxz7Ig1I|9
Hollow body kettlebell pullover|kb|10||AdoiFYIPM-k|9
Hollow body scissor kick|body|9||a4hhhmwHnRc|9
Hollow cable pullover|cable|10||A2nsrhptM00|3
Hollow hang|body|9|s|dhrzpSy2S1I|16
Hollow hold|body|9|s|x8xSTaaMmuY|7
Hollow hold single-arm kettlebell pullover|kb|10|l|19_vDyli3lY|9
Hollow rock|body|9||UDDen7SAdnk|3
Hollow to Superman|body|3||alekPnYw-us|9
Hug a ball stretch|stretch|3ec|s||
Hurdle hop|body|bcd|||
Hyperextension with no hyperextension bench|body|3cb|||
Iliotibial tract foam rolling|stretch|c|s||
Inchworm no push-up|body|07||sI5RwFQtpf4|9
Inchworm push-up|body|07||NH7kkB2gs8A|9
Inchworm stretch|stretch|b|s|6y2Gck-RREY|3
Incline barbell bench press|bar|07|p|PZ7waXzAzZc|3
Incline barbell triceps extension|bar|78|||
Incline bench cable fly|cable|07||NkBePeFtSho|9
Incline bench dumbbell front raise|db|5||UPBhFS7KogA|9
Incline bench dumbbell pullover|db|10||D8LrsXXxYL8|9
Incline bench dumbbell upright row|db|45||-mR82ynRaz8|9
Incline bench dumbbell Y raise|db|52||tjCRkXxrDSc|9
Incline bench lateral raise|db|5||VBy-i_fMwkA|9
Incline bench leg raise|body|9||V6pGX69u13w|9
Incline bench pull|bar|215||0x238F8IhJo|0
Incline bench rear delt fly|db|52||_U9gStEINYE|7
Incline bench rear delt row|db|52||cWDL8SgOm_A|7
Incline bench reverse crunch|body|9||Kht1KHaJu2g|9
Incline cable chest press|cable|057||K88hDCAfjMU|0
Incline chest press machine|mach|07||ArMbAy4emuA|3
Incline chest-supported dumbbell elbowing row|db|216||LfOTY5xPqmI|9
Incline close-grip bench press|bar|7||wbI4qof1454|3
Incline dumbbell bench press|db|07|p|jMQA3XtJSgo|3
Incline dumbbell curl|db|6|p|aG7CXiKxepw|3
Incline dumbbell eccentric fly to press|db|07||wHsgAoMq2a8|3
Incline dumbbell face pull|db|52||90cE3rCLtmo|10
Incline dumbbell fly|db|05||P4xyOv4-RC4|3
Incline dumbbell neutral-grip bench press|db|07||g4tj2lnUgpM|3
Incline dumbbell Tate press|db|7||inhHCVW8-Sc|9
Incline dumbbell triceps kickback|db|7||kR9mqN6rxpQ|9
Incline hammer curl|db|6||1Z6XiaBxwHQ|3
Incline hex press|db|07||IV7foDbpVhc|7
Incline kettlebell bench press|kb|07||34CjSZrtef0|9
Incline march|body|9||R_DpeUh3N_8|22
Incline mountain climber|body|9||bwZWjR2A0dU|16
Incline plank|body|9|s|TLkSpJVeOK0|16
Incline plyo push-up|body|07||IqtgLXcVjZ8|16
Incline push-up|body|057||ELYYefPNFow|16
Incline push-up depth jump|body|057|||
Incline push-up reverse-grip|body|095|||
Incline push-up wide|body|095||ELYYefPNFow|16
Incline rear delt swing|db|52||gAB2yztqwIw|9
Incline single-arm cable fly|cable|07|l|LGQ8Ld1GiO8|3
Incline single-arm chest press machine|mach|07|l|Ry6xmrnrcbc|3
Incline single-arm dumbbell curl|db|6|l|1_NyaHv_9KY|3
Incline single-arm dumbbell fly|db|07|l|xpqh0XDI3GY|3
Incline single-arm dumbbell hammer curl|db|68|l|_iElu3987zg|3
Incline supinated barbell bench press|bar|07||dWv80lNmJOY|3
Incline supinated dumbbell bench press|db|07||YfYAkPBYnug|3
Incline wide-grip barbell bench press|bar|07||UVBLPS_Hgm0|3
Intermediate groin stretch|stretch|b|s||
Intermediate hip flexor and quad stretch|stretch|a|s||
Internal rotation with band|band|5||MfjCK5_Ss5g|1
Inverted burpee|body|a59||M6_nkTKhaFY|22
Inverted row|body|21|p|jTaIMXRT6qY|7
Inverted skull crusher|bar|7||1lrjpLuXH4w|10
Ipsilateral deficit Bulgarian split squat|db|ac|l|Co0lSK10jMA|9
Iron cross|db|50c|||
Iron cross dumbbell walk|db|ac|s|lkz878Qx9iM|9
Iron crosses stretch|stretch|a|s||
Iso adduction glute bridge|body|dc||FmrO4lVzktw|7
Isometric chest squeezes|body|057|s||
Isometric neck exercise front and back|body|f|s||
Isometric neck exercise sides|body|f|s|3Owy1hurobA|6
IT band and glute stretch|stretch|c|s||
IT band stretch in sidelying|stretch|3|s|d4NhfoFP4Kw|5
IT band stretch with lean|stretch|3|s|OqpXCOGDjAI|5
IT band stretch with roll|stretch|3|s|Pl3oJ2iFs0Y|5
Iyt snow angel|body|52||jhFdGhcOPnQ|7
Jack knife complex|body|9||mRfBKvJvRq0|7
Jack knife crunch|body|9||wvX8AOrI_fs|7
Janda sit-up|body|9||Zyqgtb6zTFM|8
Jefferson curl|bar|3b||O6DsSMZnFIs|3
Jefferson curl on wall with ball|bar|3b||bRmPPLw8jHQ|3
Jefferson curl to overhead reach|bar|3b||ibTm6qReGUo|9
Jefferson squat|bar|aec||wcfgi6fpLAg|0
Jerk balance|bar|5cb||VKsztHiM4X4|3
Jerk dip|bar|57||mRsY-MoyWps|3
Jerk dip squat|bar|a9e||2eu_TTpkPN8|7
Jerk drive|bar|57||Xd3cs43hNpA|7
Jerk extension|bar|57||ERwwAUMleB4|7
Jerk grip overhead carry with hanging weights|other|849|s|NJSrPUZFD78|7
Jerk recovery|bar|57||Uv9Vqo9irfU|7
Jerk support|bar|57|s|Dy54MGumGyw|7
Jerk support in split|bar|57|s|5FzHz1r3tWc|7
Jerk-grip overhead carry|other|849|s|XvCtlykuy1U|7
JM press|bar|705||qPyPCQnwsd8|3
Jump lunge|body|ac|l|BR1A8T9SjIU|3
Jump over box|body|ac||3YA1W9jTrUA|3
Jump rope|cardio|aeb|pm|FDwiTmxE_Qo|3
Jump squat|body|ac||QQWsscOgGkU|17
Jumping chest to bar pull-up|body|16||fHPTXZOKfNA|3
Jumping curtsy squat|body|ac|l|q-r284nwLow|9
Jumping dip|body|07||wvzz4M9nXUE|9
Jumping jack single unders|body|a59||yLoKFZQHQSo|9
Jumping jack tap|body|a59||xObbFimgHDo|28
Jumping jacks|body|ae5||FmnrehDxEB0|9
Jumping muscle-up|body|16||rulA-cslLqk|9
Jumping pull-up|body|16||eRRmHSwl4EI|3
Jumping ring muscle-up|body|16||ozRLBoADeDo|22
Kang squat|body|bc3||vCWOFnM9Iu8|3
Keg load|other|396|||
Kettlebell Arnold press|kb|57||EAU8uxxuKdI|12
Kettlebell ballistic row|kb|216||N4eQmhFq-40|9
Kettlebell bear crawl|kb|9|s|BwKIVenhO2o|9
Kettlebell bench press|kb|07||rIMh2hkPNM4|3
Kettlebell bottoms up clean|kb|cb4||hPGzAkTCwTE|16
Kettlebell Bulgarian split squat|kb|ac|l|87u5S52zwY4|3
Kettlebell burpee|kb|a59||3z6XHciMrBI|9
Kettlebell burpee box step-up|kb|a59|l|ecfzNX2cCKg|9
Kettlebell chainsaw row|kb|216||5VkeuW9O3N8|3
Kettlebell clean to rotational press|kb|cb4||ppBgsm8s-IU|9
Kettlebell cross body carry|kb|849|s|JHf-mawldrg|9
Kettlebell cross body drop lunge|kb|ac|l|CzJJev7IUMw|9
Kettlebell cross body reverse lunge|kb|ac|l|x96HP1lvnFE|9
Kettlebell crush grip hollow flutters|kb|9||77mjjr9VEqY|9
Kettlebell crush grip leg lowering|kb|9||iBykZUkfjmY|9
Kettlebell crush press|kb|07||kPJQGv7uCQQ|3
Kettlebell cyclist hack squat|kb|ac||hj-_0w2rA_E|9
Kettlebell dead bug|kb|9||ipSP9RB3DYM|9
Kettlebell dead clean|kb|bec||0fkhlFdr_FU|16
Kettlebell deadlift to kettlebell swing|kb|cb4||W5HVwdo3ouI|4
Kettlebell deficit push-up|kb|07||fDDsPN1HJ5c|9
Kettlebell deficit split squat|kb|ac|l|vAQiQ9-oGDY|3
Kettlebell devil's press|kb|ac5||W-Zz6I--v_g|9
Kettlebell diamond plank|kb|9|s|HFQujUTQdB4|9
Kettlebell diamond push-up|kb|7||EmxoyRi9Q78|9
Kettlebell figure 8|kb|9b5|||
Kettlebell figure 8 to hold|kb|59|s|CoUPH8ofdVc|9
Kettlebell floor press|kb|07||zGqkWqza2z8|4
Kettlebell front foot elevated split squat|kb|ac|l|PK8_6kyXnxo|3
Kettlebell front rack Cossack lunge|kb|dc|l|18NqOMCsnw8|9
Kettlebell front rack front foot elevated split squat|kb|ac|l|xe2voBB7MSo|3
Kettlebell front rack knee over toe split squat|kb|ac|l|G7e7EenICzQ|3
Kettlebell front rack lunge|kb|ac|l|rXfK3GvDJwk|3
Kettlebell front rack reverse lunge|kb|ac|l|efSIg8NTcSQ|3
Kettlebell front rack reverse lunge from riser|kb|ac|l|xau2QTzAF3I|3
Kettlebell front rack Russian step-up|kb|ac|l|_knStvkY0mE|3
Kettlebell front rack shrimp squat|kb|ac|l|QlE8LSWlEwI|3
Kettlebell front rack single-arm deficit split squat|kb|ac|l|Wqq3JZs656Q|3
Kettlebell front rack single-arm reverse lunge from riser|kb|ac|l|vL_CjEzwYt4|3
Kettlebell front rack split squat|kb|ac|l|ExJCssj4YV0|3
Kettlebell front rack walking lunge|kb|ac||3YgVgApvdNk|3
Kettlebell front rack wall sit|kb|ac|s|luG8JesHLqw|3
Kettlebell goblet elevated Cossack lunge|kb|dc|l|-4_motFNymQ|9
Kettlebell goblet tall-kneeling press|kb|57||jFv05JlPjqM|9
Kettlebell goblet thruster|kb|ac5||94aJ4_HPv-Y|9
Kettlebell gorilla row|kb|216||DhxkHHRez7w|3
Kettlebell half snatch|kb|cb4||r31MtLcukLA|9
Kettlebell halo|kb|542|p|jRwUtI5aIhE|4
Kettlebell halo with overhead extension|kb|574|||
Kettlebell hammer grip biceps curl|kb|6||QxVpZfj5iTI|9
Kettlebell hang clean|kb|bec||yH0yxeLsQ6g|9
Kettlebell hang snatch|kb|cb4||I_plyDNyEDM|9
Kettlebell high pull|kb|cb4||y_BM-xPTL2E|16
Kettlebell hollow rock|kb|9||6VwU5YeonHY|9
Kettlebell horn curl|kb|6||YzTfq9VaQKs|9
Kettlebell horn curl to halo|kb|52||XN0Vmpi5ju4|9
Kettlebell horn Pallof press|kb|9|l|jJnWTxnqZNQ|9
Kettlebell Jefferson curl|kb|3b||1iUeYWgPCUE|3
Kettlebell kickstand deadlift|kb|bc3|l|46u1zusgnxc|16
Kettlebell L-sit|kb|9|s|o7CdVwYsKvQ|3
Kettlebell lateral raise hold|kb|5|s|S7E5Mvv3T_U|3
Kettlebell low hold Cossack squat|kb|dc|ls|svU3rff73Mo|9
Kettlebell lunge|kb|ac|l|1Mre6e1Vrow|3
Kettlebell mid pull|kb|9||xzN7SnwaDJ0|16
Kettlebell overhead Bulgarian split squat|kb|ac|l|7p83PYUpT_g|3
Kettlebell overhead lunge|kb|ac|l|VFbeOZN4240|3
Kettlebell overhead reverse lunge|kb|ac|l|r_WOiW_0brs|3
Kettlebell overhead split squat|kb|ac|l|lWshlezWMdE|3
Kettlebell overhead triceps extension|kb|759||6SoBzR5yJ7U|9
Kettlebell overhead walking lunge|kb|ac||diowTOcN4og|3
Kettlebell pass between the legs|kb|9cb|||
Kettlebell pirate ships|kb|59||eGv_qYDyJTM|12
Kettlebell preacher curl|kb|6||Fvhf3AsiXGg|9
Kettlebell press|kb|57||WO2JPxGCsnU|4
Kettlebell prone row|kb|216||JihMrzrBTVI|3
Kettlebell pullover|kb|10||C9WHRsKJQ9k|3
Kettlebell push press|kb|57||JDrRXqtF9pE|3
Kettlebell push-up|kb|07||tXQj51MP7bw|3
Kettlebell push-up with shoulder tap|kb|52||J7bFntWVFCs|9
Kettlebell rack box squat|kb|ac||Hcs4plI7oS4|9
Kettlebell rack Bulgarian split squat|kb|ac|l|DEEDzAP-0pc|9
Kettlebell rack curtsy squat|kb|ac|l|-B5PTyg67qA|9
Kettlebell rack deficit split squat|kb|ac|l|6negN2msX60|9
Kettlebell rack march|kb|9||aAbVFCqY4Ac|9
Kettlebell rack pistol|kb|ac|l|q7dsIlYM5Q8|9
Kettlebell renegade row|kb|29||i8VL6OjVlCY|9
Kettlebell reverse lunge|kb|ac|l|U80X36HHYRs|3
Kettlebell reverse lunge from riser|kb|ac|l|6_yjzEivpKM|3
Kettlebell reverse lunge on slider|kb|ac|l|G8VHOKVA4GU|3
Kettlebell Romanian deadlift|kb|bc3||mVSgE9S0G4w|3
Kettlebell rotational snatch|kb|cb4||PgAfycuKJyg|9
Kettlebell row|kb|216||Yx7231gDH9M|17
Kettlebell seated press|kb|57||isgW66_B2LY|3
Kettlebell side bend|kb|9|l|rLy3w99jtdQ|9
Kettlebell side plank|kb|9|ls|stEicPgM-PY|9
Kettlebell side plank hip tap|kb|9|l|D0gOT-bRGPk|9
Kettlebell side press|kb|57||Pz6hFhN8udk|3
Kettlebell single-arm deficit split squat|kb|ac|l|ce9dQ94qYiU|3
Kettlebell single-arm front rack lunge|kb|ac|l|vnwL74DnWK8|3
Kettlebell single-arm front rack reverse lunge on slider|kb|ac|l|7wCLqLLyHh0|3
Kettlebell single-arm front rack step-up|kb|ac|l|I0o8HNR64yM|3
Kettlebell single-arm lunge|kb|ac|l|WexsldxF7gE|3
Kettlebell single-arm overhead lunge|kb|ac|l|tCdyjT6r7IQ|3
Kettlebell single-arm overhead reverse lunge|kb|ac|l|shVCxsx1vmM|3
Kettlebell single-arm overhead walking lunge|kb|ac||ApTlAc-7lGY|3
Kettlebell single-arm reverse lunge|kb|ac|l|ywpuQ24WsU8|3
Kettlebell single-arm reverse lunge on slider|kb|ac|l|DS-pvuh8VEo|3
Kettlebell single-arm step-up|kb|ac|l|X7NE7zSjssg|3
Kettlebell single-arm Z press|kb|57|l|BRA_1oxnUY4|3
Kettlebell sit-up|kb|9||wXZxPX4Cv04|17
Kettlebell snatch from floor|kb|cb4||AsSC3kGYUAY|3
Kettlebell split snatch|kb|cb4||lnhUi8nbFug|4
Kettlebell sprawl|kb|a59||ow12V1wN_4E|9
Kettlebell squat|kb|ac||deJb-jp8rDo|17
Kettlebell squat clean|kb|cb4||YESrbKUKpeY|3
Kettlebell squat clean thruster|kb|ac5||1EMjGhN0vvc|3
Kettlebell step-up|kb|ac|l|NGDPf5OIc1M|3
Kettlebell suitcase curtsy squat|kb|ac|l|H6om0KoO7zQ|9
Kettlebell sumo deadlift|kb|bc3||xFU5zTZgiyE|3
Kettlebell sumo deadlift high pull|kb|cb4||E0rZyP0-xAM|3
Kettlebell sumo deficit squat|kb|ac||lYWLmsDMJ8w|3
Kettlebell sumo jump squat|kb|ac||_ExrXVxtddw|9
Kettlebell sumo squat|kb|ac||WepILpVDm4Y|3
Kettlebell swing high pull|kb|cb4||yF3lrvcLwJc|9
Kettlebell swing step|kb|cb4||_FM6yQzhqSs|28
Kettlebell switch snatch|kb|cb4||XUWYAUhHtXQ|9
Kettlebell switch snatch to windmill|kb|cb4|l|Nj0gDNzgG3o|9
Kettlebell thruster|kb|5a7|p|6QuhpfShOuM|3
Kettlebell upright row|kb|45||ypOX1ve3ZCY|3
Kettlebell walking lunge|kb|ac||_A8zq_xVX5M|3
Kettlebell windmill|kb|9cb|pl|l5bmgSHeSdI|3
Kettlebell windshield wipers|kb|9||4-fx5xh9i_Q|3
Kettlebell Z press|kb|57||QwM-pMryCaU|3
Kickboard swimming|cardio|aec|m||
Kickstand back squat|bar|ac|l|moqBxHqLl3g|3
Kickstand cyclist pistol squat|bar|ac|l|FlxzbA4Ugh0|9
Kickstand cyclist squat|bar|ac|l|h_CQUZQPjek|9
Kickstand front squat|bar|ac|l|KmxHKNbBBBI|3
Kickstand goblet squat|kb|ac|l|D9iAzjhJ9mk|3
Kickstand squat|body|ac|l|Ux3Z2vt8kLg|9
Kickstand Zercher squat|bar|ac|l|yKj9i6jwGgU|3
Kipping bar muscle-up|body|16||gKZUrrD_IEw|9
Kipping chest to bar pull-up|body|16||HjCNuH_je0U|3
Kipping dip|body|07||U8ueB67b2l4|3
Kipping handstand push-up|body|57||BzpQ1WAowuc|9
Kipping knee to elbow|body|9||L_RsyHdDsBQ|3
Kipping muscle-up|body|196||G8W0BhzrWcs|22
Kipping pull-up|body|16||YEju8qwJSRw|3
Kipping ring dip|body|07||n4dkaRHsZw4|3
Kipping toes to bar|body|9||dIp1GMj2S6A|3
Kipping toes to ring|body|9||O84cgnFyre8|3
Knee across the body stretch|stretch|c3|s||
Knee band front rack squat|band|ac||aQDLOA6WLN0|3
Knee band single-arm front rack squat|band|ac|l|Y9kJBk4UAt0|3
Knee band split squat|band|ac|l|WiRKrXZsV-s|3
Knee CARs|stretch|9||vxCGYVp3iNg|9
Knee circle|stretch|eba|||
Knee over toe forward lunge|body|ac|l|D4jtDWTu1X0|9
Knee over toe split squat|body|ac|l|ufsoFnFCqA4|9
Knee push-up|body|07||8XQ-okb5NWE|3
Knee tucks in dip support|body|07||L5u5Q8x8LwY|9
Kneeling cable crunch with alternating oblique twist|cable|9|||
Kneeling cable pull through|cable|bc3||JpFKv0SBIeY|3
Kneeling forearm stretch|stretch|8|s||
Kneeling front squat|bar|ac||V4ik7oBTKQg|3
Kneeling heel to butt pose|stretch|3|s|hM2vPmElibk|3
Kneeling high pulley row|cable|162|||
Kneeling jump|body|ac||Tdcc3uweZ9Q|9
Kneeling jump squat|bar|ceb||4qK55avGyy4|6
Kneeling jump to box jump|body|ac||qkUNjVP7_Gw|9
Kneeling jump to broad jump|body|ac||ZHakLX-ZL2g|9
Kneeling jump to high knee|body|ac||BEIgom7D5dQ|9
Kneeling jump to hurdle hop|body|ac||n4-BwwhJvYI|9
Kneeling oblique cable crunch|cable|9||HVccOHAkOtQ|3
Kneeling single-arm high pulley row|cable|162|l||
Kneeling squat|bar|c9b||SbTegdZvIgA|8
Kneeling Superman|body|3||iqGdFdUZj-E|17
Kneeling triceps stretch|stretch|7|s|6jp7eMS-FRM|9
Kneeling windmill press|kb|9|l|FdJdin-W4XY|9
Knees band roller leg curl|band|b||vkbgmf8wHec|3
Knees to chest pose|stretch|07|s|0QIg5ItxMaM|3
L hang scissor kick|body|9|s|Mv1YHDWMmgM|9
L-hang|body|9|s|7bNKlxht8Cs|3
L-sit|body|9|s|_HbccxgnCg0|22
L-sit chin-up|body|16||2FuWfA7ur7w|1
L-sit flutter|body|9|s|1LEiW2bJcGM|9
L-sit on parallettes|body|9|s|INzXCTsfhmA|3
L-sit pull-up|body|16||e1NiaKFx7gI|3
L-sit rope climb|body|16||x74T5PvqaPE|3
L-sit rope pull-up|body|16||mqyXVfUS3Is|3
L-sit to shoulder stand|body|9|s|OkIPCkXhBmY|22
Landmine bench press|bar|07||1nkFVkbdXyM|9
Landmine biceps curl|bar|6||qA3Lw_8k8a8|9
Landmine Bulgarian split squat|bar|ac|l|T5l9j-BwN2Y|3
Landmine calf raise|bar|e||Th_RhHeEjbM|9
Landmine Cossack squat|bar|dc|l|N549md2Wu2A|3
Landmine deadlift|bar|bc3||k0_jqgcCtdY|3
Landmine floor press|bar|07||tw1p4MXoG50|3
Landmine front rack Bulgarian split squat|bar|ac|l|SJYjKZ6Keas|3
Landmine front rack reverse lunge|bar|ac|l|EjzZaOI1MUw|3
Landmine front rack split squat|bar|ac|l|pSmFosCjuAE|3
Landmine glute bridge floor press|bar|07||DgqetLoKXiI|3
Landmine goblet Cossack squat|bar|dc|l|TA_nAaIhPVg|9
Landmine goblet reverse lunge|bar|ac|l|BCKjKEuNJs4|3
Landmine goblet split squat|bar|ac|l|IfR7ezW6Oxc|3
Landmine goblet squat|bar|ac||oTRl7p13XtY|3
Landmine hack squat|bar|ac||hwd_6Y9YKvI|3
Landmine half-kneeling press|bar|57|l|rUPm5VK_XUk|3
Landmine hang muscle snatch|bar|cb4||5gg6wFk7L-g|9
Landmine kickstand hack squat|bar|ac|l|WGvj4GaFvKI|3
Landmine kickstand squat|bar|ac|l|slFpmAKMf4E|3
Landmine knee on bench row|bar|216||QSQBU-OT6OY|9
Landmine lateral lunge W rotation|bar|dc|l|0z39OK7H4Cs|9
Landmine lateral raise|bar|5||ObBiuMxW8Aw|9
Landmine linear jammer|bar|59e||NOrpEdNoOVQ|12
Landmine low handle Cossack squat|bar|dc|l|AwHf0ECMDCU|9
Landmine low handle split squat|bar|ac|l|-41ytmn-Mdw|9
Landmine Meadows row|bar|216||Pie3TyYQEQE|3
Landmine offset Romanian deadlift|bar|bc3||jaRIEiVajQo|3
Landmine press in L-sit|bar|57||7u26VHeb6Os|3
Landmine push jerk|bar|57||lyl3BlOb4Cc|3
Landmine push press|bar|57||YGKakze6CLQ|3
Landmine rear delt fly|bar|52||EAS-WZ5597g|3
Landmine reverse lunge|bar|ac|l|jnOljeWtimQ|3
Landmine Romanian deadlift|bar|bc3||dFxJM8Rqiro|3
Landmine rotational clean and press|bar|ac5||z1xow-7R4GA|9
Landmine row into fly|bar|216||l51vKjUjMQ8|3
Landmine row with handle|bar|216||UKGN2LVe0Tg|3
Landmine Russian twist|bar|9||Zb-l68-4KFM|9
Landmine seated press|bar|57||ZF-Iw5ZhmME|3
Landmine single-arm thruster|bar|ac5|l|G23fLqjKgYA|9
Landmine single-arm Turkish sit-up|bar|95c|l|rj8l_u31_GY|9
Landmine single-leg hip thrust isometric|bar|c|ls|-7Xhc8a_Km8|9
Landmine single-leg Romanian deadlift|bar|bc3|l|7r2gUum_DoQ|3
Landmine sissy squat|bar|ac||pc8Whic4DIw|9
Landmine snatch high pull|bar|cb4||9unwYQOIYg0|9
Landmine snatch press|bar|cb4||hY98FSn6vk4|9
Landmine split jerk|bar|57||KWL2sdCNvJo|3
Landmine split squat|bar|ac|l|rD7QCqe4g0k|3
Landmine standing press|bar|57||y5RxyrjwKFk|3
Landmine sumo squat|bar|ac||YprfO6I_UQA|9
Landmine tall-kneeling hip extension|bar|c||GGT6ZXPUwr0|3
Landmine tall-kneeling press|bar|57||dRst1a-qu5c|3
Landmine thruster|bar|ac5||jLvQenjeus8|3
Landmine upright row|bar|45||8GBibrvgQEo|9
Landmine windmill|bar|9|l|RNf7j2YgKqw|9
Landmine Z press|bar|57||j-l7fyv-LBk|9
Landmine Zercher curtsy squat|bar|ac|l|e7jkuKuWcZ0|9
Landmine Zercher forward lunge|bar|ac|l|CbxDyBwT1zQ|9
Lat overhead stretch|stretch|16|s|UPnAf3WuMak|9
Lateral band walk plate overhead|band|c|s|v0sE6iONIZw|9
Lateral band walk step overs|band|c|s|WBng0uD9JYg|9
Lateral bench jump|body|ac||juM19Ay11-A|9
Lateral box jump|body|dce||bNHwR90FO0I|11
Lateral burpee over bar|body|a59||9ZclFW6ytMs|3
Lateral burpee over dumbbell|db|a59||ZxFVFxMn6GY|3
Lateral cone hop|body|dce||viKgp6eLiLA|12
Lateral lunge|body|dc|l|dQZjFjYyghY|7
Lateral plyo squat|body|ac||BOnA4ve8KGo|17
Lateral raise with band|band|5||mZs0Dn1eu_U|16
Lateral Russian step-up|body|ac|l|KiH3dz_rPEs|7
Lateral shuffle plank|body|9||DvAnxTxr5PY|28
Lateral squat|body|ac||9RO3e0Ti_7g|16
Lateral squat jump|body|ac||9VHAWSVJ07E|9
Lateral step-up|body|ac|l|FFNkkNY_E_w|7
Latissimus dorsi foam rolling|stretch|1|s||
Lean away cable lat pulldown machine|cable|16||c-D45pRVPeE|3
Lean away cable lateral raise|cable|5||O5iOConwajc|9
Lean away dumbbell lateral raise|db|5||iEbNm7F8dgc|9
Lean away pull-up|body|16||QWSkgrQ5Gmc|3
Leaning single-arm barbell lateral raise|bar|52|l|Ba-HmYol59U|1
Leg behind goblet squat|kb|ac||XQkQEC8pWdk|9
Leg behind pistol|body|ac|l|vwCv2x2Eg1Q|9
Leg extension|mach|a|p|s1JfTvyWdTs|3
Leg extension machine isometric hold|mach|ac|s|YRLsELzu_sg|3
Leg lowering with support|body|9|s|CFqA8o-xmN4|3
Leg press|mach|aec|p|B8KqmwdomoU|3
Leg press deadlift|mach|bc3||J58vRIfy8Kk|4
Leg press machine calf raise|mach|e||Oj-eQ4UGOAI|3
Leg press machine jump|mach|ac||fVJ2eQtw9Ms|3
Leg press machine single-leg calf raise|mach|e|l|Wr6Bik6Lrp4|3
Leg press machine single-leg press|mach|ac|l|gspQiEILqOw|3
Leg pull-in|body|9|||
Leg swing|body|cb4||UZd_j5dJsaI|9
Leg-over floor press|kb|057|||
Leg-up hamstring stretch|stretch|b|s|k1ktprTuRRw|16
Leverage decline chest press|mach|057||ouV5j9d4hfI|0
Lizard lunge|body|ac|l|AjBbg2WfL_4|3
Log lift|other|590||fP2c06_iKfc|12
Log sit-up|other|9||Uu_vUHnTopA|22
Low bar back squat|bar|ac||eh9XpiZgQnw|3
Low cable Bulgarian split squat|cable|ac|l|uGFUNRXhSxk|3
Low cable fly|cable|07||fhpgwNSdjH4|3
Low cable front foot elevated split squat|cable|ac|l|eeJJMRwlU-w|3
Low cable reverse lunge|cable|ac|l|iR0L2QmKXLA|3
Low cable Russian step-up|cable|ac|l|KC_8HxUiQXs|3
Low cable seated good morning|cable|bc3||RfPAPqYKYCw|9
Low cable single-arm Russian step-up|cable|ac|l|aQBYTNftb1Q|3
Low cable single-arm step-up|cable|ac|l|3iW2eguqSuk|3
Low cable split squat|cable|ac|l|hrRmNv4vLHE|3
Low cable squat|cable|ac||JDcJtVcUwwo|3
Low cable step-up|cable|ac|l|8vfnwB48-DU|3
Low dragon stretch|stretch|9|s|vIbx23Nk4q4|9
Low dumbbell step-up|db|ac|l|9pCLjZNrZMw|16
Low hang snatch high pull|bar|cb4||ffr1wCjXUk4|9
Low lunge hold|body|ac|ls|YIWtmma3rL0|16
Low pulley row to neck|cable|562||sVt0XUvyCog|12
Low side to side lunge|body|dc|l|uI3pPoCwprY|17
Low swing rotational clean|kb|cb4||7IBXXXLiURM|9
Low to high cable oblique rotation|cable|9||Z88U7SWhGXc|3
Lower back curl stretch|stretch|9|s||
Lower back foam rolling|stretch|3|s||
Lunge|body|ac|pl|krxGoIpg9XQ|3
Lunge front split hold|body|ac|ls|w4tbmKL6CkU|9
Lunge pass through|kb|bec|l|ktFGdHYDRKQ|0
Lunge single-leg Romanian deadlift|bar|bc3|l|6VXpiOPN77E|7
Lunge sprint|body|aec|l||
Lunge squat tap|body|ac|l|hfCtliEs12s|28
Lunge stance swing|kb|cb4|l|YM63LMQcGyI|9
Lunge with kettlebell side swing|kb|cb4|l|l_JiQHSaCew|28
Lying band triceps extension|band|7||5n6O3yJjQ8s|9
Lying bent leg groin stretch|stretch|d|s||
Lying cable chest press|cable|07||sG2oLPUpm8U|3
Lying cable curl|cable|6||G1ZaD-pAQ38|3
Lying cambered barbell row|bar|261|||
Lying close-grip bar curl on high pulley|cable|6|||
Lying crossover stretch|stretch|c|s||
Lying face down plate neck resistance|other|f||jg3Q7bkabu4|0
Lying face up plate neck resistance|other|f||__mHZwz1pzM|0
Lying glute stretch|stretch|c|s|YBV6d5TluFA|17
Lying hamstring stretch|stretch|be|s|k1ktprTuRRw|16
Lying high bench barbell curl|bar|6||HVgvZ4Xf70w|0
Lying leg curl|mach|b|p|n5WDXD_mpVY|10
Lying machine squat|mach|aec|||
Lying single-arm cable chest press|cable|07|l|tQn-XFbGIhg|3
Lying single-arm cable fly|cable|07|l|Oc2AuqdbzIw|3
Lying single-arm lateral raise|db|5|l||
Lying straight-leg raise|body|9||Zr-PtqcpeWM|17
Lying supine dumbbell curl|db|6||vEqviI34-dM|0
Lying T-bar row|mach|261||w0KnlQ-b7jw|1
Machine bent-over row|mach|216||5AYB0gs1HRo|3
Machine biceps curl|mach|6||AR-oARBkYxI|23
Machine Bulgarian split squat|mach|ac|l|7OxyDvA9H28|3
Machine deadlift|mach|bc3||uLX7Ue10WRU|3
Machine glute kickback|mach|c||NLDBFtSNhqg|10
Machine lateral raise|mach|5||0o07iGKUarI|10
Machine preacher curl|mach|6||Ja6ZlIDONac|10
Machine pullover|mach|10||oxpAl14EYyc|10
Machine Romanian deadlift|mach|bc3||IZS1TeiDkac|3
Machine shoulder military press|mach|57||ago256sqP8E|3
Machine shrug|mach|45||nDyC21LQKUk|3
Machine single-arm bent-over row|mach|216|l|7986k6wX-Ok|3
Machine single-arm shrug|mach|45|l|n_ZgA511a0k|3
Machine single-leg Romanian deadlift|mach|bc3|l|lvGeDR5C2jE|3
Machine split stance Romanian deadlift|mach|bc3|l|MQbtMjo40XA|3
Machine triceps extension|mach|7||Bx8ga1BLHLE|10
Machine triceps pushdown|mach|7||OChuGyCSC7U|10
Maltese raise|db|5||dEldtRnJdVY|3
Medicine ball adduction walk|other|dc|s|JmjTbG-kRMw|7
Medicine ball bearhug squat|other|ac||6whEm1CQ7Jw|3
Medicine ball chest toss|other|07||QA1T-0LfWks|3
Medicine ball clean|other|cb4||syHGAHOq2DE|3
Medicine ball full twist|other|95||0V-8kqnPPeM|3
Medicine ball GHD sit-up|other|9||ClY1KTVQRrE|9
Medicine ball half-kneeling chop|other|9|l|tWq5I5K9B6I|17
Medicine ball halo|other|52||5RvJ0lM7H-o|17
Medicine ball hang squat clean thruster|other|ac5||mZ1h8cqgsTY|3
Medicine ball rotation throw|other|9||hO2tKuMMoFU|17
Medicine ball Russian twist|other|9||0V-8kqnPPeM|3
Medicine ball scoop throw|other|59b|||
Medicine ball slam|other|a59||-JdL7I-HHfo|16
Medicine ball straddle adduction|other|dc||Cj3hVmFCsJ8|7
Medicine ball thruster|other|ac5||RnguPxo2Pt8|3
Middle split with knee bends|body|3||bcD76lAkE9w|9
Mixed kettlebell rack overhead hold|kb|59|s|lFqmUvZBsYY|9
Mixed rack dumbbell squat|db|ac||Z6hVqxjZfcI|3
Mixed rack kettlebell step-up|kb|ac|l|IqIXYx8cZlM|3
Mixed rack overhead dumbbell step-up|db|ac|l|U5VRLdK0Dlk|9
Mixed rack suitcase reverse lunge|db|ac|l|B7IdfJxmjCQ|9
Mixed-grip chin|body|261||XgGoehRXIdM|12
Mixed-grip weighted pull-up|other|16||VKoSy7Rd4sU|9
Monster band walk back|band|ac|s|rj1izNjAiqw|9
Monster walk|band|c|s|XECKBcirOGk|3
Mountain climber|body|a0b|p|J1VmhHODQ_E|17
Multi grip bench press|bar|07||mhRwLtwc_tU|3
Multi grip bent-over row|bar|216||x_STvG79ReQ|3
Multi grip chest-supported row|bar|216||ZzsdHsHg4M4|3
Multi grip curl|bar|6||Ad2ooRLC7F0|3
Multi grip triceps extension|bar|7||cTHsN6nVUbw|3
Muscle clean|bar|cb4||0uTo1JUT4KY|3
Muscle clean from blocks|bar|cb4||AMY4Y_iUyAc|9
Muscle clean from hip|bar|cb4||sd6k2nGX1s0|3
Muscle snatch|bar|bc3||Q8vZOhTngiQ|3
Muscle-up|body|196||4WYYpy856IE|20
Muscle-up row|body|16||revV5tr6U-8|9
Narrow-grip kettlebell push-up|kb|07||-_Pi2xFWbnc|9
Narrow-grip parallette push-up|body|07||ziVIcQe7HD4|9
Narrow-grip strict pull-up|body|16||x2CsDQbbGlA|9
Natural glute ham raise|body|bec||HOwIfNzumPE|3
Neck CARs|stretch|f||xCbL4tY2-ZE|9
Neck circle|stretch|f||2WFM9e1XwA0|9
Neck foam rolling|stretch|f|s||
Negative pull-up|body|16||R8xNrImzdwI|1
Negative push-up|body|07||DPwjyA-3dmI|22
Neutral-grip chin over the bar hold|body|81|s|kGwF4MOcr2o|3
Neutral-grip dumbbell front raise|db|5||Gq1oBDhcrEE|3
Neutral-grip dumbbell overhead press|db|57||5sHIIz-DUSs|16
Neutral-grip dumbbell preacher curl|db|6||shazq5J2DYI|3
Neutral-grip eccentric pull-up|body|16||N5CY069RD5Q|3
Neutral-grip high row machine|mach|216||kR48H2_9pGs|3
Neutral-grip lat pulldown|cable|16||RMvSbvaoVG4|3
Neutral-grip lean away pull-up|body|16||0Dxm-AYDbFU|9
Neutral-grip low cable row|cable|216||xKXhra6Htjc|7
Neutral-grip pull-up|body|16||cd_38C6LuvY|3
Neutral-grip pull-up isometric|body|16|s|lwW81HUN59o|9
Neutral-grip shoulder press machine|mach|57||LEhz8ZXNWaY|3
Neutral-grip single-arm dumbbell preacher curl|db|6|l|cUrlYtZvqpc|3
Neutral-grip single-arm high row machine|mach|216|l|XnOFGAALELQ|3
Neutral-grip single-arm shoulder press machine|mach|57|l|RsU5S5mLrEg|3
No push-up burpee|body|07||CqJ947Bj2Zg|3
No push-up burpee to plate|body|07||HUN8O5YFvo0|3
No push-up dumbbell burpee|db|07||61GZH5AUbWk|9
Nordic curl|body|b||HrOhaEnwDQY|7
Nordic hip hinge|body|b||NDE5VvnCyTU|9
Nordic leg curl negatives|body|b||vBgP7bJlgMs|9
Oblique crunch|body|9||cmep56ST1Mg|9
Oblique raise in dip support|body|07||ROr9F1CNIng|9
Oblique tuck up|body|9||HmSh1fR8dWw|9
Offset foot squat tap|db|ac||uRmy5y44E24|28
Offset kettlebell goblet squat|kb|ac||cLDceIkfWlg|16
Offset push-up|body|07||a9HYuicoXo4|9
On-your-back quad stretch|stretch|a|s||
One foot behind squat|body|ac||mI2LG9fq5tw|9
One half locust stretch|stretch|a96|s||
One handed hang stretch|stretch|16|s||
One knee to chest stretch|stretch|cb3|s|B5q48XoIW3c|1
Open palm kettlebell clean|kb|bc3|||
Otis-up|body|905|||
Outdoor running|cardio|abe|m||
Outdoor walking|cardio|aeb|m||
Over the top kettlebell snatch|kb|cb4||NPzs55wDLdY|9
Overhead air squat|body|ac||02uirDvXUUo|3
Overhead arm stretch|stretch|3|s|pNWAA-MXPIs|22
Overhead axle bar carry|other|849|s|m-R-uoXFD7U|3
Overhead barbell shrug|bar|45||H6JBrQ0H9fM|9
Overhead box squat|bar|ac||HAB6f9niLyg|9
Overhead cable triceps extension|cable|7|p|KvrP8c6eVBc|3
Overhead carry overhead squat|other|849|s|TA4z80PuTkg|7
Overhead dumbbell squat|db|ac||UyPzFRaCl0Y|3
Overhead kettlebell squat|kb|ac||dlrkgtDIYps|3
Overhead lateral raise|db|5||gHamzNksScE|7
Overhead squat|bar|a9e||bYtlyBynFjg|3
Overhead squat hold|bar|ac|s|ca-H3vdfP0s|9
Overhead squat with hanging weights|bar|ac||h6c6QE12_f0|7
Overhead stretch|stretch|908|s||
Overhead yoke hold|bar|849|s|UAt0S-KA0x4|3
Overhead yoke walk|bar|849|s|NvmgwfbTvek|3
Pallof press with rotation|cable|905|l|HRiKIeyIByw|0
Parallel squat band abduction|band|c||Ctdj4OOQ4LQ|7
Parallette handstand hold|body|57|s|5XhVgj96HJ4|3
Parallette kipping deficit handstand push-up|body|57||DpDiS9QEK4Y|3
Parallette kipping handstand push-up|body|57||vyJxKznVqvs|9
Parallette plank knees to elbow|body|9||Qp9nPNcfrPM|9
Parallette plank support dumbbell row|db|29||JS576wVG0z8|9
Parallette push-up|body|07||zl0YHnh7H3c|3
Parallette push-up to plank rotation|body|07||T1aG74SJDEk|9
Parallette strict deficit handstand push-up|body|57||it-RiUnQAE8|3
Partial range split squat|body|ac|l|l49aMJyWMzQ|3
Pelvic tilt into bridge|stretch|3|s|oje869YCAL4|24
Pendlay row|bar|216|p|cosDas3E5ok|3
Pendulum squat|mach|ac||Vc4nTpfgpoU|9
Peroneals foam rolling|stretch|e|s||
Peroneals stretch|stretch|e|s|gzw7zufAiw0|5
Petersen step-up|body|ac|l|Fpnk0TPRpzg|7
Physioball hip bridge|other|cb||-uNuauq1DLE|9
Pigeon stretch|stretch|c|s|Z4BFDxiuZaw|9
Pike assisted pull-up|body|16||YZQrYtYPN-o|9
Pike handstand push-up|body|57||m6efq9dfh00|16
Pike L flutter kick|body|9|s|xFF6Jr5M_CQ|9
Pike leg lift|body|9||ucjAgad2izQ|9
Pike leg lift hold|body|9|s|jCbac5LqELQ|9
Pike leg lift over|body|9||3eO9S15-x-Q|9
Pike squat|body|9||pXSu6JL1WTY|9
Pike stretch|stretch|9|s|x-73zT0KZuY|9
Pike stretch to back roll|stretch|9|s|ApttNJL8QQ8|9
Pin back squat|bar|ac||3GjKE-OkLyY|7
Pin front squat|bar|ac||9C-9vrZut8c|7
Pin press|bar|708||xSbsCz8ix9I|8
Pinch grip carry|other|8|s|ZIRUI6Pr_X8|3
Pinch grip single-arm deadlift|bar|8|l|Uj4qCDxwKSE|3
Piriformis foam rolling|stretch|c|s||
Pistol box squat|body|ac|l|D6Bpi6US1lI|9
Pistol squat|body|ac|l|D934zSaVtU0|3
Pistol squat to a box|body|ac|l|CNOzMl0P35s|16
Planche lean|body|9|s|TuvGG80ATTY|9
Planche press|body|57||z8mC1DND2kI|22
Planche rock|body|9|s|2kymDb5uJjo|9
Plank|body|9|ps|Qn0pD5VBrQQ|3
Plank body saw|body|9|s|IRI-aCmuQmQ|9
Plank cable row|cable|29||1eRyBDGaJQ0|3
Plank dumbbell pull through|db|bc3||rkWSD2NDeP0|9
Plank march|body|9|s|-1OWaa-DbVg|7
Plank object pull through|body|bc3||Ded8RRywpm4|3
Plank on knees|body|9|s|2gFndzMMQpw|3
Plank psoas march|body|9|s|AqnUzeONyuI|9
Plank row|body|29||-YkNnOgqPJo|9
Plank scapular retraction|body|9|s|PaXtQg_kxCo|9
Plank shoulder taps|body|52||eNjDUUyq954|9
Plank to forearm plank|body|9|s|rfPf3HCg2Ac|3
Plank to push-up|body|07||SUT3g0uED3I|16
Plank to reverse plank|body|3|s|d0c9zfwIndY|3
Plank to side plank|body|9|ls|KSO4M-_3s2o|3
Plank to squat hold|body|9|s|_8W52ttoUZI|3
Plank toe touch|body|9||rfj8IxmsR-U|3
Plank walk up|body|9|s|c-q0gvzw-U0|9
Plank with band pull|band|9||rNFD7RPyyMU|9
Plank with lateral band row|band|29||Vkx3GFJqUuQ|9
Plank with rotation|body|9||tDTH2j4dr4s|3
Plate box pistol|other|ac|l|omtXhKqYrjg|9
Plate Cossack squat|other|dc|l|-moMz59wA0s|9
Plate full raise|other|5||Op2grbxcGpQ|9
Plate halo|other|52||3Zy05g7T1vk|9
Plate hold dead bug|other|8|s|22iWA2E1h3c|3
Plate pinch|other|8||jFTV3DQf3HE|25
Plate pistol|other|ac|l|3DDMu0bsSeE|9
Plate Poliquin step-up|other|ac|l|EElHlZlnEMs|9
Plate push|other|9||oRyDt3ivTag|1
Plate seated calf raise|other|e||1vpso8stntg|3
Platform hamstring slides|body|bc|||
Plie squat|body|ac||TDPHPo6XRdU|16
Plyo kettlebell push-up|kb|057||hw14FbggBy4|0
Plyo push-up|body|057||GNVQos5I0qk|3
Plyo push-up over kettlebell|kb|07||mjw7rvFiO2I|9
Plyo push-up to plates|body|07||aRUkFqWXdd8|9
Plyometric dip|body|07||VYbIzrcjLpM|3
Poliquin lateral raise|db|5||v_NtcTG_AWo|9
Poor man's leg extension|body|ac||helGdViFjc0|3
Posterior tibialis stretch|stretch|e|s||
Powell raise|db|52|l|Hw7ZhowYEYU|3
Power clean|bar|be8|p|e8TpDdMYq4Y|3
Power clean - jerk|bar|cb4||grWTotTtogE|7
Power clean into front squat|bar|cb4||BkHMhgk-SBc|7
Power clean on riser|bar|cb4||I32oNvnoYCI|7
Power jerk recovery|bar|57||mQ_3kktGtq0|7
Power partials|db|5||-0SBRwVDoYE|12
Power snatch|bar|bec||7UZAvS9m2XE|3
Power snatch into overhead squat|bar|cb4||NPgbzeUQkLQ|7
Power snatch on riser|bar|cb4||R9T4aFG80GA|7
Power stairs|bar|bde|||
Preacher curl|bar|6||90-t0TLEXAE|7
Press behind the neck in split|bar|57||gvBgHJStFWw|7
Press in snatch with hanging weights|bar|cb4||0wFtdhIcO9o|7
Press in split|bar|57||q0tbSFAdFrg|7
Press into jerk|bar|57||i4ZluNUMXBw|7
Press sit-up|bar|905||C74XFxh0YU4|12
Pressing snatch balance|bar|cb4||HUKdl2jWm_0|3
Prisoner step-up|body|ac|l|t1NDKpj3fWE|3
Prisoner walking lunge|body|ac||zXIL5OIGmfo|3
Pronated body row hold|body|216|s|vuqbBwAJlf4|9
Pronated chin over bar hold|body|81|s|p0h2tft0v7I|3
Pronated dumbbell prone row|db|216||WBkP_U00vVs|3
Pronated high row machine|mach|216||52Ij2d-xFYo|3
Pronated pull-up isometric|body|16|s|md15xSvubO0|9
Pronated single-arm high row machine|mach|216|l|T5hPIlKzHoY|3
Pronated to supinated ring row|body|216||73vhwbmvpnI|3
Prone 90 degree external rotation|body|52||vhz-gMJc20A|3
Prone back extension|body|3||lbtWUp53Rfc|16
Prone band overhead press|band|57||Sn70zPVwTGk|9
Prone cable leg curl|cable|b||IalP0lgYPnc|3
Prone Chinese plank|body|9|s|SoF6qxbMoVo|3
Prone half angels|body|9||2Rp7_EDDSao|9
Prone leg curl machine isometric hold|mach|b|s|Te3dWV7a8Kk|3
Prone lift offs|body|c||yp03ICCB1Rs|3
Prone overhead press|bar|57||BhaPmkU4vO8|9
Prone push-up|body|07||EzZXbRiYXZA|16
Prone rear delt swing|db|52||G35IiKB7Fx4|9
Prone scap retraction isometric|body|52|s|fTELyeoUjv8|9
Prone scapular retractions|body|52||kbdjnPwCCD0|9
Prone shoulder CARs|stretch|52||AKSS5x6SzfM|9
Prone shoulder extension|body|7||y8FefBEVnmg|9
Prone shoulder external rotation|body|52||HbR4zHvuLaM|9
Prone shoulder flexion|body|9||Sayh-xglS7g|9
Prone single-leg cable leg curl|cable|b|l|SVvHypmWHLo|3
Prone T raise|body|52||yejKRcxeH90|9
Prone weighted arm circle|stretch|52||wud3idMnESY|7
Prone Y raise|body|52||Doy4Sr1h_34|9
Prone Y raise hold|body|52|s|GmXHvfH1SZQ|9
Prowler sprint|cardio|be0|m|rB4LFuZM_i8|3
Psoas march|body|a||JlkVSLZDY_M|3
Pull-up|body|162|p|jgFel4wZl3I|3
Puppy dog|stretch|3|s|2RZutumkbhY|3
Push jerk|bar|57||zHIK_7tO_-c|3
Push jerk behind the neck in split|bar|57||8DGZUCtSRRQ|7
Push jerk in split|bar|57||rns2JIpuOZQ|3
Push press|bar|5a7|p|MmjM11GJPAM|3
Push press behind the neck|bar|5ea||eAkalDSMcbo|7
Push press in split|bar|57||qIaDMAifY5s|3
Push-up knee tuck tap|body|07||JHSZVPvll4A|28
Push-up shuffle|body|07||wGcYBqRA1xI|16
Push-up to alternating toe touch|body|07||-lRA_9Bm310|9
Push-up to side plank|body|095|l|BC-i99jV3mI|9
Push-up with feet on an stability ball|other|057|||
Push-up with shoulder tap|body|52||PvtS7uH4pP0|9
Quad stretch|stretch|a|s||
Quad stretch in prone|stretch|ac|s|W98_kVhZ_sM|5
Quad stretch in sidelying|stretch|ac|s|uRRwljV-Nlk|5
Quad stretch in tall-kneeling|stretch|ac|s|U7AOY3obRv4|5
Quadriceps foam rolling|stretch|a|s||
Quadruped band chin tuck|band|f||0nKsSlBesDI|3
Quadruped cable glute kickback|cable|c||Ibwp50t3b1Y|3
Quadruped dumbbell pull through|db|bc3||zik8WNKiTv8|9
Quadruped hip CARs|stretch|c||3HcqUibHeDY|9
Quadruped hold|body|ac|s|RbofH5wqdxU|3
Quadruped lateral crawl|body|9|s|0faBXp9F8NY|9
Quadruped lift off|body|ac||Wd0I9jaKPhU|3
Quadruped planche|body|ac|s|y6ytAhTWMWU|9
Quadruped plank kettlebell pull through|kb|bc3||WQyNCzqNqso|9
Quadruped plank kettlebell row|kb|29||VGXI4B8zkEs|9
Quadruped single-arm plank|body|9|ls|tN8oKFxWwwE|9
Quadruped thoracic rotation|stretch|3||RhsweXSdVmY|9
Quadruped wrist circle|stretch|8||gL19b1BbRFQ|9
Quarter back squat|bar|ac||eh4DXMxdjr4|7
Quarter back squat jump|bar|ac||pCyUhE3N8HA|7
Quarter front squat|bar|ac||T29Vn1ki8N8|7
Rack hold overhead hold|body|59|s|FoAu2Xot0y8|16
Rack pull with band|bar|38c||qPXoEIKctOk|9
Rack pulls|bar|38c||u7NE34Vw81w|1
Rear delt fly|db|52||7Vi3nikf65I|7
Rear delt W fly|db|52||eQ7ZFfp5H1U|7
Rear foot elevated Romanian deadlift|bar|bc3||n5V5ALFJTgI|3
Rear foot elevated split jump|body|ac||dZXCHinMOus|9
Rear leg raise stretch|stretch|a|s||
Rebound jerk|bar|57||K7n36tSlA1Y|7
Recumbent bike|cardio|aec|m||
Renegade row|body|29||gi1EwrDbgJo|3
Reverse band bench press|bar|708||0xHxRGAwpsc|15
Reverse band box squat|bar|acd|||
Reverse band deadlift|bar|3cd||UySx9m9TrNI|8
Reverse band power squat|bar|ade|||
Reverse band sumo deadlift|bar|bcd|||
Reverse barbell curl|bar|68||TUX58GM5fRQ|9
Reverse bear crawl|body|9|s|IDGxGikZZ_s|9
Reverse cable curl|cable|68||0E5Itn9tw6A|3
Reverse crab walk|body|ac|s|B4sZOuTOUHw|9
Reverse crunch|body|9||P3HvB3fCD9Y|7
Reverse dumbbell bear crawl|db|9|s|AH9nWLbN65E|9
Reverse EZ curl|bar|6||GbTcCkSKlls|7
Reverse fly with external rotation|db|5||Elzc8Pr3kd8|12
Reverse hamstring stretch|stretch|b|s|AobnRaHlM7g|4
Reverse hyper|mach|bc3||moEsmKHvevc|3
Reverse inchworm|body|9||C04fm4LuI5s|9
Reverse lunge|body|ac|l|riVwQa0N-SU|3
Reverse lunge from a riser|body|ac|l|gNS2ZRQQ9sY|3
Reverse lunge off platform|body|ac|l|ecuKOQ2VVpA|16
Reverse lunge off step|body|ac|l|ILKMcbFUECo|16
Reverse lunge on slider|body|ac|l|uBZl6_Y717w|3
Reverse lunge step-up|body|ac|l|98yvk8F1bso|7
Reverse lunge to high knee|body|ac|l|fmYAcYI9ZvU|9
Reverse lunge with torso rotation stretch|stretch|39c|l||
Reverse lunge with twist|body|9|l|KjPUnSPY_3U|9
Reverse machine fly|mach|5||5YK4bgzXDp0|10
Reverse monster walk|body|c|s|G8075GqGeBI|9
Reverse plank|body|3|s|_oFQ3G5iwtc|3
Reverse plank bridge hip lift|body|c|s|9B8uNzP41JQ|9
Reverse plank march|body|3|s|frfGjEfSwNo|3
Reverse plank to tabletop plank|body|3|s|xpmPYoEQ1lY|3
Reverse plate curl|other|68||w9dhhNJ1wLA|12
Reverse preacher curl|bar|6||DjqgGTYNtg8|7
Reverse scapular push-up|body|07||GxGIT7rdNNs|3
Reverse shoulder wall circle|stretch|9||wV_knqgHqhQ|9
Reverse sled drag|mach|ac|s|EOa0-MNaw6k|3
Reverse triceps bench press|bar|705|||
Reverse-grip EZ bar cable curl|cable|6||HA4CcHfdK2o|16
Reverse-grip lat pulldown|cable|16||k5to7DFEbe8|7
Reverse-grip triceps pushdown|cable|7||Xw3MsQTwH_Q|7
Rhomboids foam rolling|stretch|24|s||
Rice bucket finger flexion and extension|body|8||rfnlTeHHw6g|7
Rice bucket wrist rotations|body|8||oY0C4EZEbGE|7
Rickshaw carry|other|89e|s||
Rickshaw deadlift|bar|a8c|||
Ring assisted Cossack squat|body|dc|l|zpc9Ln08W2E|9
Ring assisted single-arm pull-up|body|16|l|QCvg1yodt6g|9
Ring biceps curl|body|6||ePYwmm66n_I|9
Ring biceps curl isometric|body|6|s|7wiZG_CPjJg|9
Ring dip|body|705||chipFAra77M|3
Ring dip shrug|body|45||hH9QFWxM6Gs|3
Ring dip support tuck L-sit|body|07|s|S5KDbMtgLro|9
Ring handstand hold|body|57|s|F9V5iuq9F3A|9
Ring knee tuck|body|9||OL27Bb9bcPI|3
Ring L-sit|body|9|s|NUWs9n-U3SM|3
Ring leg curl|body|b||Db5UcWuloKs|3
Ring mountain climber|body|9||Yo0fqfj_1b8|3
Ring muscle-up negative|body|16||Mx31PedEpTg|9
Ring plank|body|9|s|BcaaobXxRbM|3
Ring plank circle|stretch|9||vHIyJdhlepk|9
Ring pull-up|body|16||JjpcL8nkBVo|3
Ring push-up|body|07||NFtxhtOcik4|3
Ring row|body|216||B90sF7dbP04|3
Ring row hold|body|216|s|P-buAxmBfcQ|9
Ring shoulder tap|body|52||wz3bE5OdoJw|9
Ring skull crusher|body|7||thxB_flCQUk|3
Ring support|body|75|s|Ypg0BKDi7sw|3
Ring support tuck up|body|9||l4zHM4_fSQQ|9
Ring supported alternating Cossack squat|body|dc||laj86bsy3Ns|9
Ring supported pistol squat|body|ac|l|hAaIve0oW_Q|9
Ring Y row|body|216||R5GMo5gtQTc|9
Rocket jump|body|aeb|||
Rocky pull-up pulldown|cable|162|||
Roller leg curl|body|b||ljvo3OlNK5I|3
Roller single-leg leg curl|body|b|l|10C4PpPfXS0|3
Rolling side plank|body|9|ls|9qU013HDF8I|28
Roman chair hip extension|body|c||FIqVInU54Rg|3
Roman chair leg raise|body|9||4yUZj-hO018|9
Roman chair side crunch|body|9||Pn2030IzFB8|3
Romanian deadlift|bar|bec|p|bT5OOBgY4bc|3
Rope body row|body|216||22HtNac_1Zk|9
Rope cable lat pulldown machine|cable|16||aZB6b8daPow|3
Rope climb|body|168||A6wOaloeQLo|3
Rope crunch|cable|9||6GMKPQVERzw|10
Rope kettlebell curl|kb|6||1wFhyIWpbzU|7
Rope pull-up|body|16||O570XmxD2vY|3
Rope slam|other|a59||CLnfgfr5gNs|16
Rope twist curl|bar|6||2CDKTFFp5fA|10
Rotating back extension|body|3||Q-nBfKtCpRQ|7
Rotating decline sit-up|body|9||ZeeP-gZgV0I|7
Rotating jack knife|body|9||XmQdkKhUdyA|7
Rotating sit-up|body|9||VeaiCMYiucI|7
Rotational clean to Cossack lunge|bar|cb4|l|SZRXTrUNp7U|9
Rotational clean to forward lunge|bar|cb4|l|pIQ1QpkpVeY|9
Round the world shoulder stretch|stretch|560|s||
Rower lateral lunge|body|dc|l|g3X2r5Bp0Ek|9
Rower leg curl|body|b||MnFFs9TgMrk|9
Rower leg curl single-leg eccentric|body|b|l|HCKQfLdnXHI|9
Rower pike shoulder taps|body|52||pHCeX9g2WN8|9
Rowing machine|cardio|a6e|pm|6_eLpWiNijE|25
Rowing on water|cardio|156|m||
Rucking|cardio|abe|m||
Runner's stretch|stretch|be|s|I27Bl82RWgc|16
Runners lunge thoracic rotation|stretch|3|l|cWUJQWknrq0|9
Russian step-up|body|ac|l|T0aGAd4z8_g|3
Russian twist|body|93|p|Hvtxbidjins|3
Saddle pose|stretch|a|s|jUIYqLMkz-w|9
Safety bar box squat|bar|ac||bc9KLkOCFxc|3
Safety bar Bulgarian split squat|bar|ac|l|t7WenqVep24|3
Safety bar front foot elevated split squat|bar|ac|l|D38O6z6pwjI|3
Safety bar lunge|bar|ac|l|B4kmyYPXvzw|3
Safety bar reverse lunge|bar|ac|l|9xqZM3q3ygk|3
Safety bar reverse lunge from riser|bar|ac|l|OtJei75REtg|3
Safety bar split squat|bar|ac|l|EdAnXzfBsEs|3
Safety bar squat|bar|ac||Amb9NJu4c4E|3
Safety bar walking lunge|bar|ac||7rnl-y15Fks|3
Sandbag bear hug carry|other|849|s|hBu76e72MHw|3
Sandbag bear hug hold|other|59|s|Zqr_xLwYOPc|9
Sandbag bear hug reverse lunge|other|ac|l|dd8M3MLhfjc|9
Sandbag bear hug squat|other|ac||ymSWvrARnCo|9
Sandbag bear hug step-up|other|ac|l|LyD7nH85x0c|9
Sandbag load|other|a96|||
Sandbag shoulder carry|other|849|s|35IarWLcV0s|9
Sandbag squat|other|ac||FKxkTiq-W6s|3
Sandbag walking lunge|other|ac||AKaKMukT02Y|9
Scap pull-up circle|stretch|16||VaYVUPIbxE4|7
Scap pulldown|cable|16||2NOXUZATFdk|7
Scapular CARs|stretch|52||VcIaj4GmGtg|3
Scapular pull-up|body|412||tBg1uk2K964|3
Scapular push-up|body|07||VMbyf9RKRIM|3
Scapular push-up on elbows|body|07||5nBbnRJDB8k|9
Scapular ring row|body|216||pNMl265Vq18|9
Scissor kick|body|9|s||
Scissors jump|body|acb|||
Seated 90 90 band adduction|band|dc||hVWwhWqi0V0|7
Seated Arnold dumbbell press|db|57||90PYXT3kH7Q|3
Seated band face pull|band|52||aOecbsWJh-w|9
Seated band hip abduction|band|c||D-OkklpFY18|3
Seated band leg curl|band|b||2CjzNhBdngM|9
Seated band row|band|216||Jy-WCFAofBY|3
Seated barbell overhead triceps extension|bar|7||ktU2H0DDmwk|10
Seated barbell press|bar|57||Mdx1V3v7E5g|9
Seated barbell shoulder extension stretch|stretch|7|s|8CI6XWlhOmg|9
Seated barbell twist|bar|9||3Ho1g8h23wA|12
Seated bench leg lift overs|body|9||F6fKLFtnXp4|9
Seated biceps stretch|stretch|605|s|iRwgs7kTqJo|12
Seated box jump|body|ac||64OAo8kINPQ|3
Seated Bradford press|bar|57||-u_3USQ7Pec|9
Seated broad jump|body|ac||1VBtVwYfb2g|9
Seated cable chest press|cable|07||38C2kX5-Dbg|3
Seated cable face pull|cable|52||LCk8Raj68jk|9
Seated cable fly|cable|07||scxA3IAIclc|3
Seated cable shoulder press|cable|57||r6hOZEgWwSE|3
Seated calf raise|mach|e|p|2Q-HQ3mnePg|3
Seated calf stretch|stretch|eb3|s||
Seated close-grip concentration barbell curl|bar|6|l|iynnTu_mPw8|12
Seated concentration curl|db|6|l|Xc47YLxFftQ|3
Seated dumbbell curl|db|6||O0ffoQlgCwA|3
Seated dumbbell front raise|db|5||8gUnEDhVR9I|3
Seated dumbbell full raise|db|5||NnrPumhGdjc|9
Seated dumbbell hammer curl|db|68||4hKyhFBeclI|3
Seated dumbbell lateral raise|db|5||TiG5Un0pLdA|3
Seated dumbbell power clean|db|cb4||-hyrHL8C0nU|9
Seated dumbbell press|db|57|p|RgkzQ008m3I|3
Seated dumbbell rear delt fly|db|52||YQWZ1kosZr8|9
Seated dumbbell reverse curl|db|68||qdR9wZ9fqOE|3
Seated dumbbell shrug|db|45||zgToz5FiI-E|10
Seated dumbbell Zottman curl|db|68||FG6Y_r6-DJM|3
Seated EZ bar curl|bar|6||UNR_5BUYpLg|3
Seated EZ bar reverse curl|bar|68||OB10w0UOt40|3
Seated EZ bar skull crusher|bar|7||lCr5o4qbNuM|3
Seated flat bench leg pull-in|body|9|||
Seated forward bend|stretch|bc3|s|QsZ1oPRi1xM|3
Seated front deltoid stretch|stretch|50|s||
Seated front plate raise|other|5||_prqyPzjhRs|9
Seated glute stretch|stretch|cd|s||
Seated good mornings|bar|3c||BhFyJNZJv48|3
Seated hamstring and calf stretch|stretch|be|s||
Seated hamstring stretch|stretch|be|s|50NC8uWlaaY|9
Seated head harness neck resistance|body|f|||
Seated hurdle box jump|body|ac||-Xj96X3OQ5Q|9
Seated kettlebell horn curl|kb|6||4DcfC3Cvg2c|9
Seated kettlebell press bottoms up|kb|57||7uS_6AgHk28|9
Seated leg curl|mach|b|p|ceG0f6ntNcw|3
Seated leg curl machine isometric hold|mach|b|s|M7G6i3-6xbs|3
Seated leg tucks|body|9||9-_IcDi6qEg|12
Seated neutral-grip dumbbell front raise|db|5||YTJQHXb21o8|3
Seated overhead stretch|stretch|9|s|p_wXWsfEtxo|12
Seated pike leg lifts|body|9||IcTApCXeUxA|3
Seated plate full raise|other|5||PDQwzZuf5Ug|9
Seated rope cable row|cable|216||mrjFwU3dlCs|3
Seated rotations|body|9||JCr1dXRnIWg|16
Seated row machine close-grip row|mach|216||bqiDFt7P74M|3
Seated row machine rope face pull|mach|52||FfXaXjJaqSc|3
Seated row machine rope row|mach|216||pwEWN7xxLbs|3
Seated row machine row|mach|216||Krq1dakeC-U|3
Seated row machine single-arm row|mach|216|l|glWqD2eS2Uo|3
Seated row machine supinated row|mach|216||7SlmKy8r0_Y|3
Seated row machine V-bar row|mach|216||mlef9Vm8GsU|3
Seated row machine wide-grip row|mach|216||M4IVW0xG-BA|3
Seated single-arm Arnold dumbbell press|db|57|l|2zzkQH3kzME|3
Seated single-arm band row|band|216|l|_bx9tP2lAPU|3
Seated single-arm cable fly|cable|07|l|rOnukLxaLHM|3
Seated single-arm dumbbell biceps curl|db|6|l|tMEGqKuOa-M|3
Seated single-arm dumbbell biceps reverse curl|db|68|l|sm0r0RmIOB0|3
Seated single-arm dumbbell front raise|db|5|l|SYdAiiwNvQE|3
Seated single-arm dumbbell hammer curl|db|68|l|AHy25gTY5j0|3
Seated single-arm dumbbell lateral raise|db|5|l|U7S-0otR5kc|3
Seated single-arm dumbbell palms-down wrist curl|db|8|l||
Seated single-arm dumbbell palms-up wrist curl|db|8|l||
Seated single-arm dumbbell press|db|57|l|WnEuPLyVL9g|3
Seated single-arm dumbbell Zottman curl|db|68|l|89G_CTHPH5Q|3
Seated single-arm neutral-grip dumbbell press|db|57|l|IH39bk3AcCw|3
Seated single-arm overhead press|bar|57|l|J9_3kPLy8Zc|3
Seated single-arm supinated cable lat pulldown|cable|16|l|3ogAzPqgkIE|3
Seated single-arm supinated grip dumbbell press|db|57|l|nn8W33xZYyU|3
Seated sled pull|mach|ac|s|lDITrnEs030|3
Seated spinal twist stretch|stretch|3c|s|NjKug0P2eFg|3
Seated supinated band row|band|216||Yf62NWHWkmE|3
Seated supinated grip dumbbell press|db|57||pU9D2prN2p0|3
Seated thoracic rotation|stretch|3||qY6l2O3QwbM|9
Seated top down neutral-grip dumbbell press|db|57||RJGv_qBicc0|3
Seated two-arm palms-up low-pulley wrist curl|cable|8|||
Seated vertical jump|body|ac||3x_mz9qztMI|7
Seated wide-grip cable row|cable|216||44r8t8rT1ws|9
Shadow boxing|cardio|579|m||
Shotgun row|cable|162||OjtUzGBLtew|0
Shoulder bridge press|body|c||1wDNhPo6Wck|9
Shoulder CARs|stretch|52||7JODWO1K4YI|3
Shoulder circle|stretch|54||831d53pAlho|17
Shoulder extension bridge|body|c||vXIzTJf1uZI|9
Shoulder extension stretch on floor|stretch|7|s|-fMizPggZKE|9
Shoulder internal rotation stretches|body|52|||
Shoulder press with band|band|57||Zli1UXH9ZeE|26
Shoulder raise stretch|stretch|51|s||
Shoulder stretch|stretch|5|s||
Shoulders elevated glute bridge marches|body|c||FcO7rcog5Tw|3
Shrimp squat|body|ac|l|4qMLnvW9rq8|3
Shuttle runs|body|abe|||
Side hip and quad stretch|stretch|ac|s|_xU-wIiMxpI|17
Side jackknife|body|9||eLUSfdbxvF8|0
Side leg raise stretch|stretch|d|s||
Side lying band Powell raise|band|52|l|3fv6ncaF8Qk|9
Side lying bench oblique crunch|body|9|l|drl80IYMVW8|9
Side lying dumbbell external rotation|db|52|l|D6FJe6rFuY0|3
Side lying groin stretch|stretch|db|ls||
Side lying leg hold|body|c|ls|oRHGerQg68w|3
Side lying leg raise|body|9|l|zrZuHi7EeWs|3
Side lying thoracic stretch|stretch|3|ls|Kcn9h72WopQ|9
Side neck stretch|stretch|f|s||
Side plank|body|9|pls|tbWPBOgju9g|3
Side plank band pull|band|9|l|0iIR5wsTD3I|9
Side plank cable row|cable|29|l|AyU_W4ENpMY|3
Side plank clamshell|body|c|l|r-vXg-q0d-E|7
Side plank clamshell with hold|body|c|l|1GrIAiPZMPE|3
Side plank external rotation|body|52|l|1F0IfCUr7YY|7
Side plank hip taps|body|9|l|nq_JlWSwRP0|9
Side plank leg lift|body|9|l|khGht6lHoeQ|7
Side plank lift|body|9|ls|Z5Ry2pvbGag|7
Side plank off knees|body|9|ls|GBnIR4i8Iy0|16
Side plank Powell raise|db|52|l|SrsfDavxo_o|3
Side plank rotations|body|9|l|OMc5f_JUDUU|3
Side plank switches|body|9|ls|9MQRWzikWVk|9
Side standing long jump|body|aec|||
Side to side box shuffle|body|acd|||
Side to side chins|body|168|||
Side wrist pull stretch|stretch|581|s||
Side-lying floor stretch|stretch|1|ls||
Sidelying 90 90 thoracic rotation|stretch|3||Oabrzy7c01Q|9
Sidelying active hip external rotation|body|52||VXpXD5YpS3g|9
Sidelying hip internal rotation iso adduction|body|52||D0jgnUK-eQU|7
Sidelying triceps extension|db|7||H_L1QE2nT_c|7
Single dumbbell row|db|216||wNoXB3-QMbY|22
Single unders|cardio|ac|m|FDwiTmxE_Qo|3
Single-arm 90 degree elbow carry|other|849|ls|lnKmHvlkP9s|9
Single-arm active bar hang|body|81|ls|JCViFe7dEbA|9
Single-arm against wall stretch|stretch|1|ls||
Single-arm alternating devil's press|db|ac5||l6_aD2IWEEA|9
Single-arm band biceps curl|band|6|l|KhPOS_ZwcV8|9
Single-arm band front raise|band|5|l|7gwc1PPDKAg|9
Single-arm band row|band|216|l|vwf_-q-r1EA|3
Single-arm band triceps kickback|band|7|l|dgeShXs38q4|9
Single-arm band upright row|band|45|l|mEbzwaeXNws|9
Single-arm bench press in hollow|bar|07|l|OlRs4I81XyI|7
Single-arm bottom up kettlebell clean|kb|cb4|l|QP8ZqZUuvmk|9
Single-arm cable bench press|cable|07|l|h6bMqaBgJ-M|3
Single-arm cable chest press|cable|07|l|w6Ar00OUUkg|3
Single-arm cable curl|cable|6|l|0Fofg1WBvFY|3
Single-arm cable elbowing row|cable|216|l|53wFcK9uE4M|9
Single-arm cable fly|cable|07|l|-Poe7DYQSqQ|3
Single-arm cable fly high to low|cable|07|l|iSwmOJ09-0A|3
Single-arm cable reverse curl|cable|68|l|-Mg_yIV0_kA|3
Single-arm cable reverse fly|cable|52|l|68oxNakPpB4|3
Single-arm cable row|cable|216|l|oTeuv_SlNpw|9
Single-arm cable straight-arm pulldown|cable|16|l|pOo3pNStTT4|3
Single-arm cable triceps kickback|cable|7|l|JR84gKfVJnI|9
Single-arm cable triceps pushdown|cable|7|l|V6uVYGlpz8E|3
Single-arm cable Z press|cable|57|l|sqgGtPGbavQ|3
Single-arm cable Zottman curl|cable|68|l|N1l8JG9yVQA|3
Single-arm chainsaw cable row|cable|216|l|BTtExryTaFA|9
Single-arm chest fly machine|mach|07|l|IRhSe5YD7Xw|3
Single-arm chest-supported dumbbell row|db|216|l|b80Ek9clN98|3
Single-arm chest-supported row machine|mach|216|l|UR9pPVhuW6g|3
Single-arm chin-up|body|268|l||
Single-arm cross body dumbbell Romanian deadlift|db|bc3|l|oe0kbAVoyjw|3
Single-arm cross body kettlebell Romanian deadlift|kb|bc3|l|DjDLJsYd1C8|3
Single-arm devil's press|db|ac5|l|0YT10AMtycQ|9
Single-arm downward dog|stretch|3|ls|RVu9bz126GQ|9
Single-arm dumbbell bench press|db|057|l|q3cXdiyY7-Q|3
Single-arm dumbbell bent-over row isometric|db|216|ls|3MEp0TxUjC0|9
Single-arm dumbbell biceps reverse curl|db|68|l|pVIB4MDykzc|3
Single-arm dumbbell burpee|db|a59|l|YCRpZIgd7w4|9
Single-arm dumbbell crunch|db|9|l|OR5I4jxKgqU|9
Single-arm dumbbell Cuban press|db|52|l|rlbCm2IJlPg|3
Single-arm dumbbell Cuban rotation|db|52|l|6s9umFb0xys|3
Single-arm dumbbell curl|db|6|l|4bz679Lefm0|3
Single-arm dumbbell curtsy squat|db|ac|l|NS24Na_X_gM|3
Single-arm dumbbell cyclist thruster|db|ac5|l|2Tt0XZ2pZyE|9
Single-arm dumbbell death march|db|bc3|l|gdsNnwLj-MQ|3
Single-arm dumbbell farmer's carry|db|849|ls|mKfCI8ADAjQ|3
Single-arm dumbbell floor press|db|07|l|Q1aqB3gzQd8|3
Single-arm dumbbell fly|db|07|l|AmPvHFQN4mY|3
Single-arm dumbbell front rack carry|db|849|ls|5rsJK_z8nkY|9
Single-arm dumbbell front rack front foot elevated split squat|db|ac|l|cCA2BNMgZjs|3
Single-arm dumbbell front raise|db|5|l|Kk6G4NANqMo|3
Single-arm dumbbell front squat|db|ac|l|11_CPfU8mhA|9
Single-arm dumbbell gorilla row|db|216|l|vgxaeQlnUjU|9
Single-arm dumbbell hammer curl|db|68|l|yCDJmfP1Tr8|3
Single-arm dumbbell hang power clean|db|cb4|l|D1vFJ3PCPk4|3
Single-arm dumbbell hang power clean and push press|db|ac5|l|xjEbZDoscUc|3
Single-arm dumbbell hang power snatch|db|cb4|l|O3E77RfurAM|9
Single-arm dumbbell hang snatch|db|cb4|l|3CjdnVPpW1c|3
Single-arm dumbbell hang split snatch|db|cb4|l|txnGQ3HjWko|9
Single-arm dumbbell high pull|db|cb4|l|A5HE2nDYNc0|3
Single-arm dumbbell hollow flutter kick|db|9|ls|irl8RNNVdwA|9
Single-arm dumbbell hollow rock|db|9|l|ohW-2-FMcN8|9
Single-arm dumbbell incline skull crusher|db|7|l|XxVWmNbY6yo|3
Single-arm dumbbell L crunch|db|9|l|iRxfVIwD0fs|9
Single-arm dumbbell lateral raise|db|5|l|j_uuNVJl3to|3
Single-arm dumbbell muscle clean|db|cb4|l|GA_QSRW5nkk|9
Single-arm dumbbell overhead carry|db|849|ls|1grTH_YfK_0|7
Single-arm dumbbell overhead curtsy squat|db|ac|l|-I3brLeWfrE|9
Single-arm dumbbell overhead cyclist squat|db|ac|l|Fm-EgA1xP4g|9
Single-arm dumbbell overhead triceps extension|db|7|l|lUKXtm-i21U|3
Single-arm dumbbell plank|db|9|ls|UnddD3bG4aY|9
Single-arm dumbbell plank supported row|db|29|l|jb_NPNFWqhE|9
Single-arm dumbbell power clean and jerk|db|ac5|l|fGw7Uhr_z_Q|3
Single-arm dumbbell preacher curl|db|6|l|x4XlhKAcymI|3
Single-arm dumbbell press|db|57|l|FUwme_oBDsA|3
Single-arm dumbbell press in squat|db|ac|l|1mJVOr3lsP8|7
Single-arm dumbbell push jerk|db|57|l|zkfqzyNpBJI|3
Single-arm dumbbell push press|db|57|l|XXy_v9zbskc|3
Single-arm dumbbell rack cyclist squat|db|ac|l|eGKpS3AxCVA|9
Single-arm dumbbell rack pistol squat|db|ac|l|7zTjWDDkfz0|9
Single-arm dumbbell rack split squat|db|ac|l|7Q3gkEWV5n4|9
Single-arm dumbbell rack walking lunge|db|ac||3lRO0bOUTns|9
Single-arm dumbbell rear delt fly|db|52|l|vwORLl5pT_c|9
Single-arm dumbbell reverse-grip preacher curl|db|6|l|WVzIVXv8NxA|3
Single-arm dumbbell row|db|261|l|IOy2k0Cb6Vo|7
Single-arm dumbbell row to reverse fly|db|52|l|-mkqMJMjLfY|3
Single-arm dumbbell seated overhead triceps extension|db|7|l|R_-Zv0ltkNI|3
Single-arm dumbbell skull crusher|db|7|l|DvgvfUFjb4E|3
Single-arm dumbbell snatch|db|cb4|l|iVHKrQib5Eg|9
Single-arm dumbbell split jerk|db|57|l|li8Cf-vxDvk|9
Single-arm dumbbell squat clean|db|cb4|l|9fTAtKMClcc|3
Single-arm dumbbell step-up|db|ac|l|E76FjHHJGDI|3
Single-arm dumbbell suitcase drop lunge|db|ac|l|odJviKR4Kzs|9
Single-arm dumbbell suitcase split squat|db|ac|l|eT5ol-m5gQU|9
Single-arm dumbbell sumo deadlift|db|bc3|l|nBwO0PQ3u9E|9
Single-arm dumbbell sumo squat|db|ac|l|mqqxQnNNJhY|9
Single-arm dumbbell swing|db|cb4|l|C7qDXTXIeqs|9
Single-arm dumbbell thruster|db|ac5|l|ai8VKSATm28|3
Single-arm dumbbell triceps kickback|db|7|l|MQOnCts9N9c|3
Single-arm dumbbell Turkish sit-up|db|95c|l|h9OYpweuJEc|9
Single-arm dumbbell weighted hollow hold|db|9|ls|R_JFTssRY-Q|9
Single-arm dumbbell Zottman curl|db|68|l|vFlRmQ33q8w|3
Single-arm elbowing row|db|216|l|_ZgvVUWlalw|3
Single-arm elevated plank|body|9|ls|fIecQKHC894|9
Single-arm fatbell front rack squat|other|ac|l|tdfd9IYiGQE|3
Single-arm fatbell thruster|other|ac5|l|WUEnywP_14s|3
Single-arm floor press|bar|705|l|lIM8HBrI6gU|16
Single-arm forearm plank|body|9|ls|SoWQfsLmamI|9
Single-arm front rack Cossack squat|db|dc|l|8wycy4BPx8E|3
Single-arm front rack curtsy squat|db|ac|l|_wIKzVsgkYw|3
Single-arm front rack dumbbell step-up|db|ac|l|eLQJpSsnFlA|3
Single-arm front rack dumbbell wall sit|db|ac|ls|eDLDrsW1Txg|3
Single-arm front rack kettlebell cyclist squat|kb|ac|l|1ICfDCBjAqU|3
Single-arm front rack kettlebell hold|kb|59|ls|VSeOkzC6Efc|3
Single-arm glute bridge dumbbell bench press|db|07|l|vo65EESMPXQ|3
Single-arm glute bridge dumbbell floor press|db|07|l|CeWY22tHeXo|3
Single-arm half-kneeling dumbbell press|db|57|l|2WoOrh3dqss|3
Single-arm hike clean|kb|cb4|l|TqMxakqfSak|9
Single-arm incline dumbbell bench press|db|07|l|SnZ75pFB7Wo|3
Single-arm incline lateral raise|db|5|l|Mi_amGY2FAg|0
Single-arm kettlebell bench press|kb|07|l|iQKdUgYZlGw|3
Single-arm kettlebell clean and jerk|kb|5|l||
Single-arm kettlebell clean from floor|kb|cb4|l|JrNe81MYEuI|9
Single-arm kettlebell Cossack thruster|kb|ac5|l|_D87kNsSdv0|9
Single-arm kettlebell crunch|kb|9|l|33olJuCVVbc|9
Single-arm kettlebell farmer's carry|kb|849|ls|eC7a3Q8QAwE|9
Single-arm kettlebell floor press|kb|07|l|P_ijh09h23s|3
Single-arm kettlebell front rack front foot elevated split squat|kb|ac|l|LzGLvXp3Drc|3
Single-arm kettlebell front rack Russian step-up|kb|ac|l|nijhpzgUUi0|3
Single-arm kettlebell front rack shrimp squat|kb|ac|l|65zkTixWL7k|3
Single-arm kettlebell gorilla row|kb|216|l|REEdiLuFbbo|9
Single-arm kettlebell hang clean|kb|cb4|l|yH0yxeLsQ6g|9
Single-arm kettlebell high pull|kb|cb4|l|98Jp2c7W590|9
Single-arm kettlebell hollow flutter|kb|9|ls|XYmlAgyhRpo|9
Single-arm kettlebell hollow hold|kb|9|ls|tYEo24nBRrU|9
Single-arm kettlebell jerk|kb|5ea|l|19UTShhUhR4|19
Single-arm kettlebell L crunch|kb|9|l|bDYFrlom5u0|9
Single-arm kettlebell military press to the side|kb|57|l|QQBZuMOqgEw|12
Single-arm kettlebell overhead Bulgarian split squat|kb|ac|l|CeW_mRch2uw|3
Single-arm kettlebell para press|kb|57|l||
Single-arm kettlebell plank|kb|9|ls|RR1x9bEUK18|9
Single-arm kettlebell prone row|kb|216|l|C18wSrW6j_E|3
Single-arm kettlebell push press|kb|5ea|l|GmdaoCY1DeM|3
Single-arm kettlebell rack bench tucks|kb|9|l|fqwcobHrRlg|9
Single-arm kettlebell rack carry|kb|849|ls|cfmQlK5gJo0|9
Single-arm kettlebell rack Cossack squat|kb|dc|l|b0p-pI1yABs|9
Single-arm kettlebell rack pistol squat|kb|ac|l|RHj4ErHsJAw|9
Single-arm kettlebell rack reverse lunge|kb|ac|l|BI4UJULfwzs|9
Single-arm kettlebell rack split squat|kb|ac|l|tYkfRKaP9Hc|9
Single-arm kettlebell rack squat|kb|ac|l|LtyTSmJPBUI|9
Single-arm kettlebell rack walking lunge|kb|ac||jtVvyjybfwU|9
Single-arm kettlebell rack wall sit|kb|ac|ls|QZ8YT4TVekw|9
Single-arm kettlebell row|kb|261|l|l5qelXL5nfs|3
Single-arm kettlebell seated press|kb|57|l|HDKzZ5NZvjo|3
Single-arm kettlebell side swing|kb|cb4|l|bvc3jIcTVTE|3
Single-arm kettlebell snatch from floor|kb|cb4|l|z0tHucwkYgM|9
Single-arm kettlebell split jerk|kb|5cb|l|9_aihA1_SKQ|9
Single-arm kettlebell split snatch|kb|5ba|l|3xqFzmTY9tU|0
Single-arm kettlebell split squat thruster|kb|ac5|l|DK6xdHLtDvk|9
Single-arm kettlebell squat clean|kb|cb4|l|FZ8mMUwnCQs|9
Single-arm kettlebell suitcase drop lunge|kb|ac|l|TtffLeTkO1A|9
Single-arm kettlebell suitcase split squat|kb|ac|l|JLyFg72CCrk|9
Single-arm kettlebell suitcase squat|kb|ac|l|XCSun4VX2m8|3
Single-arm kettlebell suitcase walking lunge|kb|ac||ojCvehn5SjY|9
Single-arm kettlebell thruster|kb|ac5|l|oxcGGWnb7WA|3
Single-arm landmine press|bar|57|l|uEyhSEyKRfw|16
Single-arm landmine row|bar|216|l|QTVMgZS7bHg|3
Single-arm lat pulldown|cable|162|l|HBC5s98wXko|3
Single-arm lean away dumbbell shrug|db|45|l|NygYBW1uNXE|9
Single-arm lean away kettlebell shrug|kb|45|l|9yz7NtbvmRg|9
Single-arm linear jammer|bar|507|l|y5RxyrjwKFk|3
Single-arm long bar row|bar|261|l|IHlkbFF4_e8|0
Single-arm low cable Bulgarian split squat|cable|ac|l|4v2h8HVg8BQ|3
Single-arm low cable fly|cable|07|l|aQ1U0uV2hF0|3
Single-arm low cable front foot elevated split squat|cable|ac|l|kWpPST19jf0|3
Single-arm low cable reverse lunge|cable|ac|l|x8_h1KYlFYg|3
Single-arm low cable split squat|cable|ac|l|N4Xozjxxw2w|3
Single-arm Maltese raise|db|5|l|WPTVxi8gwe0|3
Single-arm medicine ball slam|other|915|l|-JdL7I-HHfo|16
Single-arm neutral-grip dumbbell press|db|57|l|GHVfxRFhoII|3
Single-arm overhead Bulgarian split squat|db|ac|l|pEOli_ZdcBs|7
Single-arm overhead cable triceps extension|cable|7|l|HCP5ZxpbaCA|3
Single-arm overhead carry|other|849|ls|5zj1pBRvggQ|3
Single-arm overhead Cossack squat|db|dc|l|RT2uLt5_ePM|7
Single-arm overhead dumbbell squat|db|ac|l|TNGl70M0tL0|3
Single-arm overhead kettlebell squat|kb|aec|l|H132hB3E09U|3
Single-arm parallette handstand hold|body|57|ls|E0yL0SefgX0|3
Single-arm passive hang|body|81|ls|7Ml_IQGwmBg|9
Single-arm passive ring hang|body|81|ls|ppqkopqyX_s|9
Single-arm pike handstand hold|body|57|ls|FRPpBe4qQE4|9
Single-arm pinch grip carry|other|8|ls|nye5gbhYBu4|3
Single-arm plank|body|9|ls|mLVJdxVnpnM|3
Single-arm plank with scapular retraction|body|9|ls|VVQKTywkxso|9
Single-arm pronated dumbbell prone row|db|216|l|59Xv2DG7hZs|3
Single-arm push-up|body|057|l|JiHkxqbhNuw|1
Single-arm rack carry|other|849|ls|nXSa4hj6Zco|16
Single-arm rack drop lunge|kb|ac|l|o2eodUhb3H4|9
Single-arm reach slider push-up negatives|body|07|l|BjsOXwYnsqY|9
Single-arm reverse plank bridge|body|c|ls|0mTowzw-6Fc|9
Single-arm reverse plank dumbbell press|db|3|l|26Cm_OawbIo|3
Single-arm ring plank|body|9|ls|oqqm_0WG8jk|3
Single-arm ring row|body|216|l|MwoVNtRlrfc|3
Single-arm ring row hold|body|216|ls|TnGK_zTpl-Q|9
Single-arm Romanian deadlift|bar|bc3|l|NsHJiDNZY3o|3
Single-arm rope cable curl|cable|6|l|1G0UPv34k-8|7
Single-arm rope climb|body|16|l|lF0XIT7yLgk|22
Single-arm rope triceps pushdown|cable|7|l|9x-OnFp9RE0|7
Single-arm row|body|216|l|u63l9f0dAHU|22
Single-arm scap push-up|body|07|l|SIhtxKpyucw|9
Single-arm seated cable chest press|cable|07|l|za0atC4lm9E|3
Single-arm seated cable row|cable|216|l|SkMJJKd8Bec|3
Single-arm shoulder press machine|mach|57|l|guRVBTLERH0|3
Single-arm side deadlift|bar|a9e|l||
Single-arm single-leg landmine row|bar|216|l|tUZVSbvJrnU|3
Single-arm single-leg ring row hold|body|216|ls|SfA5pZ7erYc|9
Single-arm split stance band press|band|57|l|nuZ8vgL0vRA|16
Single-arm sprawl|body|a59|l|b9sKj4vtsCo|9
Single-arm straight-arm band lat pulldown|band|16|l|s08SWmiCbqU|9
Single-arm suitcase Bulgarian split squat|db|ac|l|zd43lr9wgDY|9
Single-arm suitcase dumbbell squat|db|ac|l|5D7OdeSX8jY|3
Single-arm suitcase dumbbell walking lunge|db|ac||TyFIHGcETN8|3
Single-arm suitcase dumbbell wall sit|db|ac|ls|DzNc7cSB9Bo|3
Single-arm suitcase kettlebell wall sit|kb|ac|ls|aQBbsu3dMCE|3
Single-arm sumo kettlebell deadlift|kb|bc3|l|qLn2SDqnAjg|3
Single-arm supinated dumbbell prone row|db|216|l|7JyK6G7fvGI|3
Single-arm supinated grip chest-supported row machine|mach|216|l|a4T5D1IKv50|3
Single-arm supinated grip dumbbell press|db|57|l|j_32Be141Z0|3
Single-arm supinated seated cable row|cable|216|l|fVqjr3cjp0s|3
Single-arm tall-kneeling Arnold dumbbell press|db|57|l|vRDkRKYsvNI|3
Single-arm tall-kneeling dumbbell press|db|57|l|2MgI3JPngiM|3
Single-arm tall-kneeling dumbbell push press|db|57|l|olZeAGH3UN4|3
Single-arm tall-kneeling kettlebell push press|kb|57|l|-1sKm-2k_R8|3
Single-arm tall-kneeling reverse triceps pushdown|cable|7|l|-lF9oUGpKg4|3
Single-arm Tate press|db|7|l|7YALH28ECZ8|7
Single-arm Turkish sit-up|kb|95c|l|5jBU88WL5II|9
Single-arm upright cable row|cable|216|l|rS6LlojEGkE|3
Single-arm wiper push-up|body|07|l|hsqdFWUUTS4|9
Single-arm z-press|body|57|l|xMD7S378yA8|7
Single-leg back squat|bar|aec|l||
Single-leg band hip adduction|band|dc|l|GMCTJvMB-is|9
Single-leg band hip extension|band|c|l|6uDyJ8o_-eY|16
Single-leg band leg curl|band|b|l|9ATyxEznRRk|9
Single-leg barbell hip thrust|bar|c|l|TixKjNgKQXw|3
Single-leg bodyweight calf raise|body|e|l|gMVldYEmoL8|16
Single-leg box jump|body|ac|l|w5PUa6QYpe0|3
Single-leg box jump step down|body|ac|l|0S0_laniXxI|9
Single-leg broad jump|body|ac|l|19AuUZjN2nM|9
Single-leg butt kick|body|aeb|l|lGfI2026J94|0
Single-leg cable calf raise|cable|e|l|Sws2eEghdSQ|3
Single-leg cable hip abduction|cable|c|l|tSNl_R9qgfE|9
Single-leg cable kickback|cable|cb|l|xO5WVJGVJ2w|1
Single-leg cable Pallof press|cable|9|l|v-SjJd10_n0|3
Single-leg cable pull through|cable|bc3|l|f5uOldAAUfw|3
Single-leg cable Romanian deadlift|cable|bc3|l|hLGR9wlCwZg|3
Single-leg cable Romanian deadlift with row|cable|216|l|jV6UgaRPwBY|3
Single-leg cone tap|body|9|l|zZvroZmDwUo|9
Single-leg depth box jump|body|ac|l|GpSl-ntOxD4|9
Single-leg dip bar knee tuck|body|07|l|jjJGAr6GZws|3
Single-leg double kettlebell Romanian deadlift|kb|bc3|l|JkKxFADvLvk|9
Single-leg double muscle snatch|bar|cb4|l|UCAd9kpzy3E|9
Single-leg dumbbell good morning|db|bc3|l|n_vM0zpO7gM|9
Single-leg dumbbell hip thrust|db|c|l|fMgiSC0eHzc|3
Single-leg dumbbell muscle snatch|db|cb4|l|Kavn1x2IM4A|9
Single-leg dumbbell row|db|216|l|bT8LcfNjvqo|7
Single-leg elevated bench dip|body|7|l|_Ekn3bsCzmw|9
Single-leg extension|mach|ac|l|UE4AoV_sk_0|16
Single-leg feet elevated hip thrust|body|c|l|_HFLNmJmC2U|3
Single-leg forearm plank|body|9|ls|IlA6yd54pVM|9
Single-leg forward bend|stretch|bc3|ls|VnFYS4EIjfw|3
Single-leg GHD hip extension|body|c|l|8FYfiyuOqRc|3
Single-leg glute bridge|body|cb|pl|6pvdY3sXUbo|3
Single-leg glute bridge hold|body|c|ls|vyxetZZazBE|7
Single-leg goblet half squat isometric|kb|ac|ls|Ngcsc_5Tc38|9
Single-leg good morning|bar|bc3|l|YV3T7sQ7u3Y|7
Single-leg hack squat machine|mach|ac|l|gkuNGBTcCgg|3
Single-leg high box squat|bar|acb|l||
Single-leg hip abduction machine|mach|c|l|Vz1GRwGS2nc|3
Single-leg hip adduction machine|mach|dc|l|o2lc3tN2Bxk|3
Single-leg hip raise|body|5|l|vvOQMGh5Glw|17
Single-leg hip thrust|body|c|l|vYHqQmurSUk|3
Single-leg hip thrust hold|body|c|ls|tPwp1ZFjBNE|9
Single-leg hip thrust machine|mach|c|l|wtWF_GbVJLE|3
Single-leg hip thrust march|body|c|l|-wc6mNOGFOs|9
Single-leg hollow body hold|body|9|ls|_2NhOrUgjHM|3
Single-leg hop progression|body|acd|l||
Single-leg kettlebell clean|kb|cb4|l|9xW_Q26iPEk|9
Single-leg knee tap squat|body|ac|l|3Qu7DLqtIdw|1
Single-leg kneeling leg curl machine|mach|b|l|MpcCi714bDg|3
Single-leg kneeling leg curl machine isometric hold|mach|b|ls|oE59JgqtP6Q|3
Single-leg L - sit on parallettes|body|9|l|VXa61x9_Pts|3
Single-leg l-hang|body|9|ls|oBw8T3kC20c|3
Single-leg L-sit|body|9|ls|t6tbCqfEotA|9
Single-leg lateral hop|body|acd|l|CMkuOg3Krtg|26
Single-leg machine calf raise|mach|e|l|yA7FYyN_L7o|9
Single-leg pike leg lift|body|9|l|qtDF3Ug5bqA|9
Single-leg plyo step-up|body|ac|l|_OJRGBTDB0Y|16
Single-leg plyometric glute bridge|body|c|l|cExh41fA3A4|28
Single-leg prone leg curl machine|mach|b|l|2x5VUTGDGlo|3
Single-leg push-off|body|aeb|l||
Single-leg push-up|body|07|l|_k_DJJrRmn4|3
Single-leg reverse hyper|mach|bc3|l|4S7X6NhUudA|3
Single-leg reverse plank bridge|body|c|ls|MucVn2mIOk4|9
Single-leg ring knee tuck|body|9|l|mBNWF7Nk76s|3
Single-leg ring L-sit|body|9|ls|oSy_KdtcGI0|3
Single-leg ring plank|body|9|ls|-SpqZ4Z2vwU|3
Single-leg ring push-up|body|07|l|DF1U4Zj0f9w|3
Single-leg Romanian deadlift|bar|bc3|l|plcU3-k6fao|3
Single-leg seated calf raise machine|mach|e|l|4NUJeFJ14F4|3
Single-leg seated leg curl machine|mach|b|l|h5NievMGthk|3
Single-leg side plank hip taps|body|9|l|8kKt39xs8QQ|9
Single-leg single-arm cable Romanian deadlift|cable|bc3|l|TrPou5FzhLk|3
Single-leg skater squat|body|ac|l|9Uft5HI8Pp4|1
Single-leg Sorenson hold|body|3|ls|ePnxH3-lNF0|3
Single-leg squat|body|ac|l|keSzg7MaoVQ|22
Single-leg squat to box|body|ac|l|uJ4eA2wUXdw|1
Single-leg stability ball wall sit|body|ac|ls|EYKt6TA-KAQ|9
Single-leg stand with leg swing|body|cb4|l|2OEoOFb1Gck|16
Single-leg straddle leg lifts|body|dc|l|F9JqkXJ5fR8|9
Single-leg strict toes to bar|body|9|l|HuTCrVivmII|9
Single-leg stride jump|body|acd|l||
Single-leg trap bar squat|bar|ac|l|RrIhmdZfflQ|3
Single-leg tuck L hang|body|9|ls|ESJCMvjgX8U|9
Single-leg tuck L-sit|body|9|ls|VDD1W2zk_Zk|9
Single-leg tuck up|body|9|l|hgdatqaG1hM|9
Single-leg V-up|body|9|l|T7dt59hNPiY|7
Single-leg wall sit|body|ac|ls|feycgHkZxvg|3
Sissy squat|body|ac||_kuzM5gKU8U|3
Sissy squat machine|mach|ac||vFNpnEal4TM|3
Sit squat stretch|stretch|ac|s||
Sit-up|body|9|p|f9Yi_74xF_c|3
Skater band walk|band|ac|s|c5X2YHxEIS0|9
Skater box jump|body|ac||6nCACNa5Q80|9
Skater jump|body|ac||CaN4zfIPyXU|9
Skating|cardio|acd|m||
Ski erg|cardio|ac|m|W94kmOmBGCE|3
Slant board bodyweight Jefferson curl|body|3b||nlakRNbYI6A|9
Slant board sit-up|body|9||DAnTf16NcT0|10
Sled drag|mach|ac|s|RlJNKgu26UA|3
Sled drag face pull|mach|52|s|wBluWi6BYQg|9
Sled overhead backward walk|mach|5e2|s|XPFR58rk6s4|0
Sled overhead triceps extension|mach|7|s|6gNGbIjSj8g|0
Sled pull through|mach|bc3|s|jWR0yLuLbp0|9
Sled push|mach|ae0|ps|rB4LFuZM_i8|3
Sled reverse fly|mach|5|s|Wo7jivak5Yg|0
Sled row|mach|261||oKZw5agncPI|3
Sled sprint|mach|ac|s|eZuTgF8PWvY|9
Sledgehammer swing|other|9e8|||
Sledgehammer wrist rotation|other|8||-74Zxn1YB0o|7
Slider goblet lateral lunge|kb|dc|l|NgpW7dfTc4s|9
Slider lateral lunge|body|dc|l|2rbLIlqnNhg|9
Slider mountain climber|body|9||9DTNHLWAJ1U|9
Smith incline shoulder raise|mach|50||7E5TExnR4W0|12
Smith machine behind the back shrug|mach|45||1svNIMxnGFM|6
Smith machine behind the neck press|mach|57||Ex81dYhX8FI|3
Smith machine bench press|mach|057||1UMDU-HmGYc|3
Smith machine bent-over row|mach|261||r0VYu9hwfNY|3
Smith machine biceps curl|mach|6||kFhrpD-HbPo|3
Smith machine box back squat|mach|ac||ntRzKF4UKBg|3
Smith machine Bulgarian split squat|mach|ac|l|617rlyLCJ-c|3
Smith machine calf raise|mach|e||ofEDDXpFgj8|3
Smith machine close-grip bench press|mach|705||G8FlztZvfJ8|3
Smith machine crush press|mach|07||Nt49920XCF8|3
Smith machine curtsy lunge|mach|ac|l|5UlAVMb8PCc|3
Smith machine deadlift|mach|bc3||igHvWuP2MDU|3
Smith machine decline bench press|mach|07||sx_k3Xx0tHM|3
Smith machine deficit Romanian deadlift|mach|bc3||F8Hr24OqehY|3
Smith machine deficit split squat|mach|ac|l|jabo-n30LwA|9
Smith machine drop lunge|mach|ac|l|91d3L8TUZZc|9
Smith machine front box squat|mach|ac||9rnDp6ZKgLQ|3
Smith machine front foot elevated split squat|mach|ac|l|zlVzz0s-m1A|3
Smith machine good morning|mach|bc3||KRfnJq4Rav4|3
Smith machine hack squat|mach|ac||J3df6XxEr-M|3
Smith machine hang power clean|mach|bc3||YjxK7RppzIM|0
Smith machine hip raise|mach|9||n2GP6ZrRayw|0
Smith machine hip thrust|mach|c||BakGsAociA4|3
Smith machine incline bench press|mach|057||XLP7spQFAdM|3
Smith machine JM press|mach|7||sBTQrlutPBM|9
Smith machine knee over toe split squat|mach|ac|l|_yoSFsnPyJQ|3
Smith machine leaning lunge|mach|ac|l|sib7JORCXoA|3
Smith machine leg press|mach|aec||-EPxfU5RmdI|3
Smith machine low bar back squat|mach|ac||zXmEixDrAzE|3
Smith machine narrow stance front squat|mach|ac||DQ8WORjh9jg|3
Smith machine narrow-grip incline press|mach|07||PYijbpxFAv8|10
Smith machine overhead shoulder press|mach|57||xSU-_wgAgig|3
Smith machine pistol squat|mach|aec|l|PE0RzAQ16X0|0
Smith machine reverse calf raise|mach|e||y_HYoKh7LJA|0
Smith machine reverse lunge|mach|ac|l|TK-5lUZZUOs|3
Smith machine reverse lunge from riser|mach|ac|l|n8y0JSEMMtI|3
Smith machine Romanian deadlift|mach|bc3||G6saqfkdBFQ|3
Smith machine row|mach|216||3QcJggd_L24|10
Smith machine seated overhead press|mach|57||oYbWXyEdQkQ|3
Smith machine side bend|mach|9|l|wGs6r53Q6IM|9
Smith machine single-arm press|mach|57|l|R55Ko7iHu4Q|3
Smith machine single-arm shrug|mach|45|l|OEUoEnDN0Do|3
Smith machine single-arm upright row|mach|564|l|Ycr-mcU0rMc|0
Smith machine single-leg calf raise|mach|e|l|9rAzgZ9J0vM|3
Smith machine single-leg good morning|mach|bc3|l|KsSO0x2Se84|3
Smith machine single-leg hip extension|mach|c|l|smrCw__6Lkk|3
Smith machine single-leg hip thrust|mach|c|l|7i71jUeNq14|3
Smith machine single-leg Romanian deadlift|mach|bc3|l|CUnv-FF0y6s|3
Smith machine split squat|mach|ac|l|j-TJxRRPu64|3
Smith machine split stance Romanian deadlift|mach|bc3|l|PN9OHAoP1V8|3
Smith machine squat|mach|aec|p|_jcAAqMMtnc|1
Smith machine step-up|mach|ac|l|6qVcmdLLVHc|3
Smith machine stiff-leg deadlift|mach|bc3||G6saqfkdBFQ|3
Smith machine sumo Romanian deadlift|mach|bc3||e6KDk2gIUAw|3
Smith machine supinated bench press|mach|07||-8Fpd89_MNc|3
Smith machine supinated bent-over row|mach|216||ZjzUNteZPd8|3
Smith machine upright row|mach|462||m2cnRkkYwc0|3
Smith machine wide stance back squat|mach|ac||4GlMzAIX3XE|3
Smith machine wide stance front squat|mach|ac||gmq8JiU3Ves|3
Smith machine wide-grip bench press|mach|07||BwPXZRWzBhQ|3
Smith machine wide-grip incline press|mach|07||SHL81neluiI|10
Smith machine Z press|mach|57||nYU196X6udU|3
Smith machine Zercher squat|mach|ac||st_gNka4h_o|3
Snatch|bar|a6c|p|eSWOpnkv9HU|3
Snatch balance|bar|aec||8KKQTdnxWso|7
Snatch bar around the knees|bar|cb4||aeUNgrbKISQ|22
Snatch bench pull|bar|cb4||7bT9SYkz8mY|7
Snatch deadlift|bar|b8c||uTo0jW1tcl8|3
Snatch grip overhead hold|bar|cb4|s|W5CpsYaryFs|9
Snatch grip rack pull|bar|cb4||0Q3SG6GAhB8|9
Snatch grip stiff-leg deadlift|bar|cb4||vuNvtBamV_E|7
Snatch high pull|bar|cb4||3nvf-bcz0nw|3
Snatch high-pull on riser|bar|cb4||rG9d1fZxDkY|7
Snatch lift-off|bar|cb4||dXd_I6TMAEI|7
Snatch on riser|bar|cb4||CMwhAZ3rt0w|7
Snatch press|bar|cb4||dkrUGT7VRF0|7
Snatch pull|bar|bec||gqIqXFmYQUQ|3
Snatch push press|bar|cb4||KD-9_XjGLfI|7
Snatch shrug|bar|485||TOfpapB5wF8|7
Snatch-grip bench row|bar|cb4||0m6BnkrB9Aw|7
Snatch-grip bent row|bar|cb4||OZ3gHXWSUkQ|7
Snatch-grip overhead carry|other|849|s|3qOa2aNMFGE|7
Snatch-grip overhead carry squat|other|849|s|wix0T3FuCyY|7
Snatch-grip overhead carry squat with hanging weights|other|849|s|BFpcixtX1r8|7
Snatch-grip overhead carry with hanging weights|other|849|s|ttX11IFhzhk|7
Snatch-grip Romanian deadlift|bar|cb4||2mcAyCgsPvg|7
Snatch-grip upright row|bar|45||DfC1Js6s27k|7
Snow angel|body|52||AVks_XjTB7Y|7
Snow angel slide|body|52||TxbpAxrQ_N4|7
Soleus calf raise|body|e||-9WJeQzqhBs|3
Soleus stretch|stretch|e|s|RCjNN6JfSmE|5
Sorenson hold|body|3|s|XKDwOdO40Oo|3
Spanish squat|body|ac||nzleoxLE_Dc|3
Speed tap|body|9||G0S5BUtTW_c|28
Spider crawl|body|905|s||
Spider curl|bar|6||TVjOooXvzO8|1
Spin bike|cardio|ac|pm|X-pLl6Z1nLk|3
Spinal stretch|stretch|213|s||
Split clean|bar|ae8||mg3y0ffvv7g|7
Split jerk|bar|acb||liXIf8lAj6c|3
Split jerk overhead hold|bar|57|s|0ei4R5MVc4g|9
Split jump|body|aec||nccJ_jrhDNQ|9
Split snatch|bar|be8||VFdCGK8yk-8|22
Split squat|body|ac|l|Py2Qeg-D5T0|3
Split squat iso|body|ac|ls|0sukKOLZ3z8|9
Split squat isometric hold|body|ac|ls|-r7Irjm7vCQ|9
Split squat with dumbbell|db|acb|l|Wcmg-3iHwjQ|3
Split stance double kettlebell clean|kb|cb4|l|EsV5_zVY4Hg|9
Split stance double Russian swing|kb|cb4|l|Iyeb25eQElM|9
Split stance dumbbell curl|db|6|l|MaCZAhtIpgs|3
Split stance dumbbell good morning|db|bc3|l|kJ1QiGD0STE|9
Split stance dumbbell meadow row|db|216|l|pAW7FWmm01A|9
Split stance dumbbell muscle clean|db|cb4|l|UVzdncFgU5M|9
Split stance dumbbell muscle snatch|db|cb4|l|PYZsJmL5H5w|9
Split stance dumbbell Russian swing|db|cb4|l|mssuUMptESQ|9
Split stance dumbbell swing|db|cb4|l|60Ur8COfYX4|9
Split stance dumbbell thruster|db|ac5|l|47ULhoN9aWs|3
Split stance goblet good morning|db|bc3|l|sRkX3T4qhps|9
Split stance half squat isometric|body|ac|ls|kF25vYfzuGY|9
Split stance high pull|bar|cb4|l|XOcrzk_wOWI|9
Split stance hip thrust|body|c|l|2oUMJ8cB-o8|9
Split stance Jefferson curl|bar|3b|l|IC-tvOUXHl0|9
Split stance kettlebell ballistic row|kb|216|l|rFNJ70-06gA|9
Split stance kettlebell press|kb|57|l|8uPCIkEhHy8|9
Split stance kettlebell row|kb|216|l|j89qOqwjEc4|9
Split stance kettlebell thruster|kb|ac5|l|HFlf-u3d74M|3
Split stance landmine Meadows row|bar|216|l|Mk8zztYkInU|9
Split stance landmine press|bar|57|l|5KZF1xdgA-A|3
Split stance landmine Romanian deadlift|bar|bc3|l|koW8PzXivG0|9
Split stance pressing windmill|kb|9|l|MhJE7e7BLcw|9
Split stance snatch from floor|bar|cb4|l|_3kLu-m6p2M|9
Split stance strict press|bar|57|l|H13OPM6hDbQ|3
Split stance swing to snatch|kb|cb4|l|jUxd0wNwmAs|9
Split stance switch snatch|bar|cb4|l|d1vrOyS7apM|9
Split sumo stance dumbbell deadlift|db|bc3||z8z9TYCzfV0|9
Sprawl to tuck jump|body|9||IdOUprNrgAs|9
Sprawls|body|a59||jdYw85tvskA|9
Sprawls to forward lunge|body|a59|l|E-Z2r1HHxVk|9
Sprints|cardio|abe|m|3qtBRbkNpd4|17
Squat box jump|body|ac||sUK1NDgjIcg|7
Squat clean thrust|bar|cb4||7Oth7b9tAv0|9
Squat clean thruster|bar|ac5||4qZWqKDAhkQ|3
Squat hip rotations|body|9||D0pu0FhCdFo|9
Squat hold|body|ac|s|Ql2l_EMM30E|9
Squat jerk|bar|aec||iFc4l24llpw|7
Squat jerk behind the neck|bar|57||N5JcuERvwAA|7
Squat thoracic rotations|stretch|3||Kuy4F_1Kzrs|9
Squat with band|bar|ade||tfJSxPJPaNs|9
Squat with chains|bar|ade||ZA14FPIZJM8|7
Squat with plate movers|bar|acd|||
Squatting iso adduction|body|dc||_IzaS8Y7NWo|7
Squatting quad clean grip hold|bar|cb4|s|99xG62BpUdY|9
Squatting quad snatch grip hold|bar|cb4|s|ehixh_k4JUo|9
Squatting quad stretch|stretch|ac|s|j0rkEh71RNU|9
Stability ball cable crunch|cable|9||O7Rc7v-UxQ4|3
Stability ball crunch|other|9||s_CXq2gEiUk|17
Stability ball dead bug|other|9||IZE8woIduAU|3
Stability ball dumbbell bench press|db|07||e11R1Sk24Xs|3
Stability ball hip lift|other|c||-uNuauq1DLE|9
Stability ball knee tuck|other|9||PbCgRWzQPc8|17
Stability ball leg curl|other|b||XkESHgkTdFw|17
Stability ball mountain climber|other|9||P6etpDUfGWE|3
Stability ball pelvic rock|other|9||n2wrHHXwp4A|16
Stability ball plank|other|9|s|u3fRI_CneBg|3
Stability ball pull-in|other|9|||
Stability ball reverse hyper|mach|bc3||ursNNgJv0qY|17
Stability ball rollout|other|9||-Ph4P7pCWzY|16
Stability ball sit-up|other|9||7L90imlW0es|3
Stability ball V-up|other|9||emdCRbo9PUE|3
Staggered good morning|bar|bc3|l|hyVyF07jPr4|7
Staggered stance cable Romanian deadlift|cable|bc3|l|I64a14fUFLs|3
Staggered stance deadlift|bar|bc3|l|uJwN5lvPRos|3
Staggered stance dumbbell Romanian deadlift|db|bc3|l|RFuCfiMfJ1w|3
Staggered stance Romanian deadlift|bar|bc3|l|UDKuhQqMIBs|3
Staggered stance Russian kettlebell swing|kb|cb4|l|-fVLZFNGmrc|3
Staggered stance single-arm cable Romanian deadlift|cable|bc3|l|PptDYD4eBnc|3
Staggered stance trap bar deadlift|bar|bc3|l|MHSw6l4bnlw|3
Stairmaster|cardio|aec|m||
Standing active shoulder flexion|body|9||nOf7lwBAh0c|9
Standing band hip abduction|band|c||CRpDEFu-a9c|3
Standing band hip adduction|band|dc||mX4EVBcATFo|7
Standing band hip external rotation|band|52||8Cm8ec5fOX8|7
Standing band hip internal rotation|band|52||V0ljc1gP-qE|7
Standing band kickback|band|c||pdP0uJXvc44|3
Standing band psoas march|band|a||fDB0IOJQ7YE|9
Standing barbell calf raise|bar|e||LnWEIjIls-M|3
Standing barbell twist|bar|9||2Fxy16og_dA|7
Standing biceps stretch|stretch|605|s||
Standing cable lift|cable|95||CzCWvgh0jis|27
Standing cable row|cable|216||9LIoy2M_io0|3
Standing cable wood chop|cable|95||iTmMPyDzeYA|1
Standing calf raise|mach|e|p|LnWEIjIls-M|3
Standing calf stretch|stretch|e|s|8gfr7nHXIrE|9
Standing dumbbell band press|db|57||jQYtK4KgJC4|9
Standing elevated quad stretch|stretch|a|s||
Standing forward bend|stretch|bc3|s|sEkviQXKPFE|3
Standing front barbell raise over head|bar|5|||
Standing hamstring and calf stretch|stretch|b|s||
Standing hip circle|stretch|cd||Z1mSnrxNlpA|16
Standing hip flexors stretch|stretch|a|s||
Standing IT band stretch|stretch|3|s|fJ6TUTIz8dM|17
Standing knee raise|body|9||qFbV50PzzNA|3
Standing lateral stretch|stretch|9|s||
Standing leg curl|mach|b||oWu8RxtWdGE|5
Standing leg raise|body|9||8Kqst-W0fpM|3
Standing medicine ball hip internal rotation|other|52||j94n5Sn_Vt8|7
Standing Olympic plate hand squeeze|other|86|||
Standing pelvic tilt|stretch|3c|s|1VQ5ITSDpaI|24
Standing rope cable row|cable|216||LztI52VtYKM|3
Standing single-arm dumbbell Arnold press|db|57|l|qNmpayYUrYA|9
Standing single-leg cable leg curl|cable|b|l|moINRYS0S8U|3
Standing soleus and achilles stretch|stretch|e|s||
Standing supinated cable straight-arm pulldown|cable|16||Eg_VP74u4SI|3
Standing supinated grip dumbbell press|db|57||YXGGEby0umc|3
Standing toe touches stretch|stretch|be|s|gmLS4RllgoQ|9
Standing towel triceps extension|body|7||fpmhCrrnP0M|12
Standing two-arm overhead throw|other|501|||
Standing windmill|body|9|l|aSEeugbCIBs|9
Star jump|body|aec||h6wu4_LOhyU|24
Star plank hip taps|body|9||qdHmrIlw6VU|9
Star plank rotations|body|9||-VA26j06FnY|9
Star side plank|body|9|ls|9K8XTNN7tFs|7
Step-up|body|ac|l|RRuWVDefORg|3
Step-up jump|body|ac|l|SKE0FWqekIs|9
Step-up with knee raise|body|cba|l|P_Pp7aRTau0|0
Sternum pull-up|body|16||MttjyaLbzbc|3
Stiff-leg barbell good morning|bar|3cb||2k5W4PTlCDw|3
Stiff-leg dumbbell deadlift|db|bc3||cYKYGwcg0U8|10
Stiff-leg muscle snatch|bar|cb4||aZa3xeT2Lg8|9
Stomach vacuum stretch|stretch|9|s||
Straddle arrested Superman|body|dc||OCarhkWLVno|3
Straddle glute hold|body|dc|s|O-drZBqhZMI|3
Straddle hip circle|stretch|dc||4q7UNmewjJY|3
Straddle hollow body hold|body|dc|s|Mq2KSyUGzHk|3
Straddle hollow rock|body|dc||NyJd-O0bYtw|3
Straddle leg lift hold|body|dc|s|BBJUK1Les-U|3
Straddle leg lift overs|body|dc||rfhDECSaE8s|9
Straddle leg lifts|body|dc||NTyWXDw_0Ts|3
Straddle pike leg lift|body|dc||rbcFIqgjzYA|9
Straddle pike leg lift isometric|body|dc|s|G7yGndhs-bI|9
Straddle plate front raise|other|5||IEWhsi93r3g|9
Straddle press to handstand|body|57||DRYQDMUVgYE|22
Straddle rope climb|body|16||AINKDQrGUJI|3
Straddle stance Jefferson Zercher curl|bar|6||b8GD60CMfw0|9
Straight bar bench mid row|bar|261|||
Straight bar cable Romanian deadlift|cable|bc3||svfE-TR3T7Q|3
Straight bar cable sumo Romanian deadlift|cable|bc3||bbvaf5jF520|3
Straight raise on incline bench|bar|54||XRyzgA2zsZk|12
Straight-arm band lat pulldown|band|16||-ZDuVzzMeTU|9
Straight-arm bent row|bar|16||JQwl1m40XQA|7
Straight-arm kettlebell Russian twist|kb|16||usAoNA_ZgAI|9
Straight-arm pulldown|cable|1|p|ev7LG1QG05U|7
Straight-arm ring shoulder extension|body|16||XGQEYwRKLfI|9
Straight-arm shoulder rotations|body|16||FtSb3941JIc|9
Straight-leg calf stretch|stretch|e|s|TVwffV2M_hQ|17
Straight-leg deadlift|bar|bc3||cl5pYaFYX1U|7
Straight-leg hip bridge|body|c||OSA2T5IOZaU|9
Straight-leg hip bridge hold|body|c|s|YT9s-eV8q0U|9
Straight-leg hip bridge march|body|c||XvunRNE2vF4|9
Straight-leg hip lift|body|c||w7Yvp15OEic|9
Straight-leg straight-arm sit-up|body|16||P2-ZuSIFcW8|9
Strict chest to bar pull-up|body|16||QNfFgEk3KfU|3
Strict chest to ring pull-up|body|16||CZptSmnuWdA|9
Strict dip|body|07|p|_YAwqEDgURk|3
Strict L pull-up on rings|body|16||gvTyEai_6vY|9
Strict push-up burpee|body|07||Abx5Pp4U4sQ|3
Strict ring muscle-up|body|16||IWreKAHpmrE|3
Strict toes to bar|body|9||UdJYY1Ilk_o|3
Strict toes to ring|body|9||tVPjhPWh12U|3
Strict wall facing handstand push-up|body|57||33R5BZtrJVA|3
Stride jump crossover|cable|acd|||
Suitcase carry|other|849|ls|taFIJ3dbS28|16
Suitcase cyclist squat|bar|ac||5Xn0tndUy2Q|9
Suitcase dumbbell wall sit|db|ac|s|nLOIgukB4Ro|3
Suitcase kettlebell wall sit|kb|ac|s|XBq4016TB4U|3
Suitcase Poliquin step-up|db|ac|l|DJhMYgpgedQ|9
Sumo deadlift|bar|bd8|p|OKMDYjnK8m8|3
Sumo deadlift high pull|bar|cb4||XIQOmaLAqbE|3
Sumo deadlift with band|bar|bd8||G6dG6ClaX5Q|3
Sumo deadlift with chains|bar|bcd|||
Sumo deficit deadlift|bar|bc3||bnYekgCKfv0|10
Sumo good morning|bar|bc3||FZouVy4opAM|3
Sumo kettlebell Romanian deadlift|kb|bc3||BiGg03wf6a4|3
Sumo Romanian deadlift|bar|bc3||vr8OToLRGyQ|3
Sumo squat|bar|ac||4eDJa5MnAmY|10
Sumo squat jump|bar|ac||dsA7xtwQJ8g|9
Sumo stance forward bend|stretch|bc3|s|-ro4qH49s7I|3
Sumo stance goblet good morning|db|bc3||kVKJdR-KyIU|9
Sumo stance goblet squat|db|ac||Z7MNzR0cZoQ|9
Sumo stance kettlebell rack squat|kb|ac||6CaBlrdOPjs|9
Superman hold|body|3|s|W8vlZfmxOpM|3
Superman raise|body|3||6HkulroDMSA|7
Superman rocks|body|3||wG1L4otl1M8|9
Superman stretch|stretch|3cb|s|v4nNlF3WDs0|3
Supinated band row|band|216||AtAVt9sYlSU|3
Supinated barbell floor press|bar|07||2nbzYMmDGGA|3
Supinated bench press|bar|07||wHqNjY4GMRk|3
Supinated bent-over barbell row|bar|216||ribtD2d8cs4|3
Supinated chin over bar hold|body|81|s|1GzxEueuHMU|3
Supinated dumbbell bench press|db|07||KFsb2_MY7Ts|3
Supinated dumbbell floor press|db|07||XrS7i5H74XU|3
Supinated dumbbell front raise|db|5||EQwaNcCpq4U|9
Supinated dumbbell prone row|db|216||3GPZEiVM7fE|3
Supinated grip barbell press|bar|57||Ulfhv3B7ZeQ|9
Supinated grip body row|body|216||zH0NW6_eX78|9
Supinated grip dumbbell bent-over row|db|216||VAFdz4A7auY|9
Supinated grip pull-up negative|body|16||uSpGt9Mwcb0|9
Supinated high row machine|mach|216||YFRjHAvcYW8|3
Supinated incline chest press machine|mach|07||3h6SQgHY1uI|3
Supinated incline single-arm chest press machine|mach|07|l|IEjgt3K-0fQ|3
Supinated L-sit pull-up|body|16||TIpj40tyjJM|3
Supinated lean away pull-up|body|16||XzHVUyh3iJM|9
Supinated narrow-grip weighted pull-up|other|16||FiAK30r0xtk|9
Supinated pull-up iso|body|16|s|ekyEgU1f2ik|9
Supinated ring row|body|216||M52o9ys7jU4|3
Supinated seated cable row|cable|216||GZumszPEXM0|3
Supinated single-arm band row|band|216|l|WnTP1_xT-YE|3
Supinated single-arm high row machine|mach|216|l|0APrlfFVCKI|3
Supinated single-arm standing cable row|cable|216|l|LtlrT9oRIUw|3
Supinated standing cable row|cable|216||yOjR1XSUWB4|3
Supinated tuck pull-up isometric|body|16|s|hjBFJvZsLgI|9
Supinated wide-grip strict pull-up|body|16||hxjT174aI2M|9
Supine active hip internal rotation|body|52||3wQbJ-AXggw|9
Supine band lat pullover|band|10||duabhh1OZT8|9
Supine band plank march|band|9|s|LSdZP6v4d84|7
Supine band triceps extension|band|7||cEBORj8vz6Y|9
Supine chest throw|other|705||HAx7yP4fP4g|12
Supine Chinese plank|body|9|s|KmIovl1NoiI|3
Supine iso adduction knees to chest|body|07||MrrUmjpWEbE|7
Supine kettlebell horn triceps extension|kb|7||H9qVyzqm1XY|9
Supine knee CARs|stretch|9||WGcmhwepNeM|9
Supine leg lowering|body|9||nZWrJ0KDxx4|9
Supine scapular retraction push-up|body|07||Ai9iH0gYufo|9
Supine scapular slide|body|52||YFmUQVHA92E|16
Supine single-arm overhead throw|other|901|l|GPmscIDo5gc|12
Supine single-leg raise|body|9|l|DHsdVQUBoRE|3
Supine squat on wall|body|ac||6w5mv2u-Ud8|3
Supine twist|stretch|9|s|J2MIqEmQJxA|3
Supine two-arm overhead throw|other|901||GKs19qrNrPw|12
Supported bridge|body|c||OrHYwJ4BKXo|3
Suspended fallout|body|903||0FAMdxWgFnA|1
Suspended reverse crunch|body|9|||
Suspended split squat|body|acd|l||
Svend press|other|085||cIoUZOnypS8|1
Swimming backstroke|cardio|157|m||
Swimming breaststroke|cardio|05a|m||
Swimming butterfly|cardio|105|m||
Swimming freestyle|cardio|157|m||
Swing to power clean|bar|cb4||1GawvG-2hK8|22
Switch grip hangs|body|81||w9wZ661g79k|3
Switch lunge|body|ac|l|KQzzdfgGCBU|9
T push-up|body|07||VaGTYE2Mzbo|3
T-bar row|mach|216||yPis7nlbqdY|10
T-bar row with handle|bar|261||KDEl3AmZbVE|1
Tabletop knee to elbow|body|9||mMVaSyWlZdA|3
Tabletop reverse plank|body|3|s|-c7gJdNv5fY|3
Tall clean|bar|cb4||UElJ2i_vdE8|3
Tall jerk|bar|57||e3WCrMfJ7hc|3
Tall muscle clean|bar|cb4||rebjWdAlVjA|7
Tall muscle snatch|bar|cb4||cGf80O157z4|7
Tall plank kettlebell pass through|kb|9|s|7LdOcIHJbO0|9
Tall plank knee to elbow|body|9||62rsrgk86kA|9
Tall power jerk|bar|57||gf365quTYIA|7
Tall power jerk behind the neck|bar|57||2n8zNvEUcU8|7
Tall snatch|bar|cb4||GUQB6KGfn3w|3
Tall split jerk behind the neck|bar|57||6dWUC1YIOds|7
Tall-kneeling Arnold dumbbell press|db|57||rk--_060APg|3
Tall-kneeling band overhead press|band|57||vTylZs7WBSM|16
Tall-kneeling barbell press|bar|57||iO5bhF89ti0|9
Tall-kneeling barbell push press|bar|57||j9OiQsZTOR4|9
Tall-kneeling bodyweight windmill|body|9|l|tUn6jJ_D5Qc|9
Tall-kneeling bottom up kettlebell press|kb|57||zlosFkTwleE|9
Tall-kneeling bottom up kettlebell windmill|kb|9|l|9GNP790htFc|9
Tall-kneeling Bradford press|bar|57||IsOEvqyB2Rg|9
Tall-kneeling cable chest press|cable|07||W6HixXhKE3k|3
Tall-kneeling cable overhead press|cable|57||MMEcjZ9MEBM|3
Tall-kneeling cable Pallof press|cable|9|l|EtEPKajf0PE|3
Tall-kneeling chop|cable|9||iqKrUGqFJ48|16
Tall-kneeling double kettlebell overhead hold|kb|59|s|AIkGeRLFbc8|9
Tall-kneeling dumbbell goblet press|db|57||ypPFMYHX_GI|9
Tall-kneeling dumbbell halo|db|52||o2fnaHrJ6mE|9
Tall-kneeling dumbbell press|db|57||4eHMLDREUWg|3
Tall-kneeling dumbbell push press|db|57||Jao8nhLRN1M|3
Tall-kneeling dumbbell windmill|db|9|l|9AMgE7FWawg|9
Tall-kneeling goblet hip extension|kb|c||AzVx82Ocebw|3
Tall-kneeling kettlebell chop and lift|kb|9||BslVJKQXlcQ|9
Tall-kneeling kettlebell press|kb|57||z_Vz7InmEJg|3
Tall-kneeling kettlebell push press|kb|57||03O2-Xl6rOE|3
Tall-kneeling kettlebell windmill|kb|9|l|IiGPB7KJgG4|9
Tall-kneeling landmine goblet press|bar|57||wZKgwekN-ok|9
Tall-kneeling landmine push press|bar|57||CHZ8nPj_nUs|9
Tall-kneeling landmine windmill|bar|9|l|mRHWjIe087Q|9
Tall-kneeling lift|cable|c||ejl3X2pXtGI|16
Tall-kneeling oblique stretch|stretch|9|s|v7hnlSx4wHg|9
Tall-kneeling plate hip to halo|other|52||478YjsfIByU|9
Tall-kneeling shoulder circle|stretch|52||FhJrw-aXAGM|9
Tall-kneeling single-arm cable chest press|cable|07|l|avD4U9dHCpg|3
Tall-kneeling single-arm cable overhead press|cable|57|l|2g6WcVQNw4k|3
Tall-kneeling single-arm kettlebell curl|kb|6|l|4-XdMohaPVE|9
Tall-kneeling single-arm kettlebell press|kb|57|l|1KTVxJcUB3k|3
Tall-kneeling single-arm overhead press|bar|57|l|q0R1C_jfjpM|16
Tall-kneeling triceps lat stretch|stretch|7|s|2jeBD4nRPWo|9
Tall-kneeling weight plate windmill|other|9|l|Kpx580alirg|9
Tate press|db|705||cCSxFRaN2Kg|7
The straddle stretch|stretch|bde|s|uKg1rqo9YrE|11
Thoracic rotation|stretch|3||r60En95PwAA|17
Thruster|bar|ac5||pXi8OuQcVxs|3
Tibialis bar raise|bar|e||pAma08vv620|9
Tire flip|other|ae0||mjIj2h0jmqw|22
Toe sit|stretch|9|s|tHUo9C-SBBg|9
Toe stretch with towel|stretch|3|s|QUoR0cXUsg0|5
Toes elevated dumbbell Jefferson curl|db|3b||ldxY4RlY4LA|9
Toes in rings crunch|body|9||GNbxLOJL9s8|3
Toes in rings plank|body|9|s|tSAxZl4P_VI|3
Toes to drop squat|body|9||G-xF6_531fQ|9
Toes to rings|body|9||apLRyoRi8ks|9
Toes up good morning stretch|stretch|bc3|s|CCU11Rpcbds|4
Top hold lateral raise|db|5|s|SKf8wHlIFX0|10
Top of dip hold|body|07|s|K3YE-tG6kPo|3
Top of ring dip hold|body|07|s|yO0CiQQ1cPQ|3
Torso rotation stretch|stretch|9|||
Torso twist|body|9||m6wMGqCmCL0|9
Towel hang|body|81|s|0X2vlUzN6Go|16
Towel pull-up|body|16||5e_ZbBDu-G8|3
Trail running walking|cardio|aec|m||
Trap bar carry|bar|849|s|CCzkSChEynQ|3
Trap bar cyclist squat|bar|ac||CHb1Ri43hdI|3
Trap bar deadlift|bar|acb|p|FYx76NSijfU|3
Trap bar hold|bar|59|s|OkxnHHkJ8eQ|3
Trap bar jump|bar|ac||Tu_mnujnZwA|9
Trap bar Romanian deadlift|bar|bc3||SKrUfcwEwNA|3
Trap bar squat|bar|ac||ezWS07xkIzE|3
Treadmill running|cardio|aec|pm|8Tk_tvIbjBM|3
Treadmill walking|cardio|aec|m|8Tk_tvIbjBM|3
Triceps lunge|body|7|l|8P3p5ELiTEE|16
Triceps pushdown rope attachment|cable|7||y6EdXBdL75A|3
Triceps pushdown V-bar attachment|cable|7||_TJEo13dNi8|3
Triceps side stretch|stretch|75|s||
Triceps stretch|stretch|71|s|6jp7eMS-FRM|9
Tripod headstand|body|52|s|HE9MEi1gCW8|3
Tripod kettlebell hip row|kb|216||rRP1yArvk3U|9
Tuck crunch|body|9||4EJy-v6K0B0|0
Tuck hang|body|9|s|Wp0_XZVT0XA|3
Tuck hollow body rock|body|9||tfGjmCOsf54|9
Tuck jump|body|9||1XYeIUTmBc8|7
Tuck L hang from bar|body|9|s|QA_dH6cjbw0|9
Tuck L pull-up|body|16||zoCQXK5ucCw|9
Tuck L-sit|body|9|s|uhwksFgjsxg|3
Tuck L-sit flutter|body|9|s|bkjbP8QcfH0|9
Tuck L-sit on kettlebell|kb|9|s|7_05dk1Ab5A|9
Tuck ring L-sit|body|9|s|R1LrH69X4VE|9
Tuck ring sit|body|9||4zuufz_n3SE|3
Tuck rope climb|body|16||Wq9OMFYBWpI|9
Tuck up in dip support|body|07||vkQEOOlVjSU|9
Tuck up on dip bar|body|07||dxDSRQts2XU|9
Tuck up to V-up|body|9||0oITrMv4hZM|9
Turkish complex|kb|95c|l|16uBwkUVDKQ|9
Turkish sit-up Z press|kb|95c|l|FOdI5tm_JZs|9
Under switch to crab reach|body|ac||Yrgx959kdME|9
Underhand EZ bar row|bar|216||H260SUUyJBM|10
Upper back extension|body|3||eY_l0wvjML8|7
Upper back stretch|stretch|2|s||
Upper back-leg grab stretch|stretch|b32|s||
Upper spinal floor twist|body|3||0_ReRXt_uTU|9
Upright barbell row|bar|54||eg2QH0YmDsc|7
Upright cable row|cable|45||mfOPUKscBXw|3
Upright row with band|band|45||VdQsc1Sz4wQ|16
Upward dog|stretch|3|s|_arnMWbvYro|3
Upward stretch|stretch|501|s||
V-bar pull-up|body|162||kAAuh1-SxXw|0
V-bar pulldown|cable|162||gNFMkFL5yPQ|3
V-up|body|9||4X3xVPrSNNg|3
V-up hold|body|9|s|zFKhAdUA7H0|9
Vertical jump|body|ac||85FvMEHl3Vo|7
Vertical swing|db|bca|||
Waiter curl|bar|6||DjgrEWlgGaY|9
Waiters bow|body|9||mVlIo--g_KE|9
Walk on toes|body|ac|s|Fvv82yh6jWs|16
Walk to split|body|ac|s|IN6GlLxXON4|7
Walking good morning|bar|bc3||IGZ_APNaqAQ|3
Walking kettlebell snatch|kb|cb4||x8Rtb3gkxxw|4
Walking lunge with single-leg balance|body|ac||dZ_MN50SjLQ|16
Walking lunge with weight overhead|other|ac||OmjKyr_Q7fE|1
Walking reverse lunge|body|ac||rjblpTxLhyw|3
Walking Russian kettlebell swing|kb|cb4||ivLTqNCgxqM|3
Wall assisted push-up|body|07||IlgO8Sppw0Y|17
Wall assisted snow angel|body|52||W7eEZO-IyU0|17
Wall ball squat|body|ac||zfDmFJJYIds|1
Wall dead bug|body|9||eQSfaW5-gLg|3
Wall facing handstand hold|body|57|s|H0BN1XC3ngM|3
Wall facing hip taps|body|c||NoWMwvTUeMs|3
Wall facing shoulder taps|body|52||sH1eOixVSTU|3
Wall handstand with shoulder taps|body|52||Po2YjztYwGg|4
Wall press leg lower|body|9||clr5FwGOg9c|9
Wall press scapular push-up|body|07||FF3QXwdeyGo|9
Wall psoas march|body|a||CekaEcB8SkM|9
Wall sit|body|ac|ps|5lvRUqZIgo0|3
Wall sit dumbbell curl|db|6||Hdq1YmOigxE|3
Wall sit march|body|ac|s|k8sLPlsrybA|7
Wall sit single-arm kettlebell press|kb|ac|l|r9OEV8ik-_M|9
Wall slide|body|52||rdYvqHTRc8M|7
Wall slide with lift -off|body|52||DwqcX8VVpkU|7
Wall walk|body|ac|s|YfEKoyZ9Ljw|3
Weight plate bent-over row|other|216||DrnJ1mesSPw|9
Weight plate good morning|other|bc3||RFqVThxe-Wo|9
Weight plate hollow flutter|other|9|s|If7pn5ZFY60|9
Weight plate Kang squat|other|bc3||fJigBduO3d8|9
Weight plate L crunch|other|9||2eCLS_biLqM|9
Weight plate Russian twist|other|9||exyrKvsD-t0|9
Weight plate squat|other|ac||7x69FzJwSxg|9
Weight plate squat hold|other|ac|s|SMeXHClPyj4|9
Weight plate Turkish sit-up|other|95c|l|A7sXEmRwTQQ|9
Weight plate walking lunge|other|ac||M5k_TSkrFH0|9
Weighted ankle stretch|stretch|e|s|2uAKlT9SGIw|9
Weighted ball hyperextension|other|3cb||4-X4nRb9AMI|9
Weighted ball side bend|other|9|l||
Weighted bench dip|other|705||vOLI6avgF7Q|9
Weighted butterfly lifts|mach|dc||C1Fqgz3Z4T8|9
Weighted butterfly stretch|stretch|dc|s|iPOE8svH22c|9
Weighted chest to bar pull-up|other|16||_6GK0xoktzw|3
Weighted chest to bar supinated pull-up|other|16||p-OgCSxFA0Y|3
Weighted crunch|other|9|||
Weighted deficit push-up|other|07||WU0cHOozY3w|9
Weighted extended side plank|other|9|ls|s78mIZksT1U|3
Weighted GHD hip extension|other|c||CHRbTdJF_0M|3
Weighted GHD sit-up|other|9||678VGWCgDpo|9
Weighted hanging knee tucks|other|9||w-HIuYnpJlw|9
Weighted hollow hold|other|9|s|XM3cOUabgVo|9
Weighted jump squat|bar|aec|||
Weighted L pull-up|other|16||TNnFcavIuCI|9
Weighted neutral-grip pull-up|other|16||-27Ofi_wMFc|3
Weighted parallette push-up|other|07||gV9Cr01J7Og|9
Weighted pistol|other|ac|l|AzQWZeLiIH4|3
Weighted plank|other|9|s|WV_4UH6Eqck|3
Weighted pull-up|other|162||2m58VKBEQuo|3
Weighted push-up|other|07||eM89z8sojy4|3
Weighted ring dip|other|07||vGTtl-dy8Iw|3
Weighted ring plank|other|9|s|ekGmzqwXB8c|9
Weighted ring push-up|other|07||K1CrpueauCs|9
Weighted side plank hip taps|other|9|l|alt7bS28slA|9
Weighted single-arm active bar hang|other|81|ls|2iOdHLKq2TM|9
Weighted sissy squat|bar|aec|||
Weighted sit-up|other|9||h6uUlCJyYHM|9
Weighted sit-up with band|band|9|||
Weighted squat|other|aec|||
Weighted strict bar dip|other|07||qQRtfheCMnk|9
Weighted supinated pull-up|other|16||ylSSCipTaCk|3
Weighted tuck L hang|other|9|s|OToKmStn4tM|9
Weighted tuck L-sit|other|9|s|dfYQw5R9MJI|9
Wide child's's pose|stretch|3|s|10DJVRr4mA0|16
Wide stance back squat|bar|aec||JXdGBp_YYz0|1
Wide stance seated good morning|bar|bc3||L0d5uMiqSmQ|9
Wide-grip barbell bench press|bar|057||Lb-BXthcK7s|3
Wide-grip barbell floor press|bar|07||YwLjxqEYg0w|3
Wide-grip bent-over barbell row|bar|216||v1vHiCUc_K0|9
Wide-grip body row|body|216||dQ3aZWvr6Rg|9
Wide-grip cable EZ curl|cable|6||AbWC9KxD8Co|7
Wide-grip decline barbell bench press|bar|057||iLl4ghLEgB4|3
Wide-grip decline barbell pullover|bar|10||VZrgXy-aySE|0
Wide-grip lat pulldown|cable|162|p|r9xoBR4-ZNk|3
Wide-grip pull-up|body|16||7IV729pBFUc|3
Wide-grip pull-up negative|body|16||9l1MImpmI4E|9
Wide-grip push-up|body|07||isj-3SX5e2s|9
Wide-grip rear pull-up|body|162|||
Wide-grip standing barbell curl|bar|6||45fzrpviouw|0
Wide-grip supinated passive hang|body|81|s|BdzaccoJHtc|9
Windmill press|kb|9|l|LTUamvD6b5o|9
Windmills stretch|stretch|cb|s|xkqvxdrfav0|7
Windshield wipers|body|9||rarfskHQCg0|3
Worlds greatest stretch|stretch|3|s|SHuJ94op8A0|9
Wrist CARs|stretch|8||S6ISEJYPRr0|3
Wrist circle|stretch|8||wRSk1_C6yOM|6
Wrist extension isometric|body|8|s|A_cGI4QEgvo|9
Wrist extension stretch|stretch|8|s|RuQ126GJLHY|9
Wrist flexion isometric|body|8|s|Rm4WVUfleVc|9
Wrist flexion stretch|stretch|8|s|uPgy1H5xlMI|9
Wrist roller|body|85||McGV72pgEMY|7
Wrist roller extension|body|8||MLdh6qAjIWk|7
Wrist roller flexion|body|8||KcFoEP2HwVQ|7
Wrist rotations with straight bar|bar|8|||
Yoke|bar|849|s|VNCmbiDwbFM|22
Yoke hold|bar|849|s|9FVLtooe_MU|3
Yoke walk|other|a9c|s|DL_N-FCX47E|3
Z press|bar|57||cp__wvXJcDQ|3
Zercher box squat|bar|ac||LM7jpBdrqPQ|3
Zercher foot elevated split squat|bar|ac|l|AcTTOvIeArg|9
Zercher good morning|bar|bc3||LElW4KOm3vk|3
Zercher lunge|bar|ac|l|OoE0eUUOOFM|3
Zercher reverse lunge|bar|ac|l|VOpO2BjcJSU|3
Zercher reverse lunge from riser|bar|ac|l|4_K2F06g7i0|3
Zercher split squat|bar|ac|l|aCcUvdlafD8|3
Zercher split squat from deficit|bar|ac|l|FMNlN2Rr8XA|3
Zercher squat|bar|aec||0SO-nv4NDvw|3
Zercher walking lunge|bar|ac||plp6k4eoiys|3
Zottman curl|db|68||ZXbOOIOPOi8|3
Zottman preacher curl|db|68||pCQo4VJxmhI|3`;
// Joined exercises: old id, id that stayed.
const ALIAS={"x-1-25-rep-air-squat":"x-air-squat","x-1-25-rep-back-squat":"x-back-squat","x-1-25-rep-barbell-bench-press":"x-barbell-bench-press","x-1-25-rep-barbell-curl":"x-barbell-curl","x-1-25-rep-barbell-floor-press":"x-floor-press","x-1-25-rep-barbell-hip-thrust":"x-barbell-hip-thrust","x-1-25-rep-barbell-press":"x-barbell-overhead-press","x-1-25-rep-barbell-sumo-deadlift":"x-sumo-deadlift","x-1-25-rep-barbell-z-press":"x-z-press","x-1-25-rep-cable-curl":"cable-curl","x-1-25-rep-chest-fly-machine":"x-chest-fly-machine","x-1-25-rep-cyclist-goblet-squat":"x-cyclist-goblet-squat","x-1-25-rep-decline-barbell-bench-press":"x-decline-barbell-bench-press","x-1-25-rep-decline-dumbbell-bench-press":"x-decline-dumbbell-bench-press","x-1-25-rep-dip":"x-strict-dip","x-1-25-rep-double-kettlebell-floor-press":"x-kettlebell-floor-press","x-1-25-rep-dumbbell-bench-press":"x-dumbbell-bench-press","x-1-25-rep-dumbbell-floor-press":"x-dumbbell-floor-press","x-1-25-rep-dumbbell-hip-thrust":"x-dumbbell-hip-thrust","x-1-25-rep-dumbbell-preacher-curl":"x-dumbbell-preacher-curl","x-1-25-rep-ez-bar-curl":"x-ez-bar-curl","x-1-25-rep-ez-bar-preacher-curl":"x-ez-bar-preacher-curl","x-1-25-rep-front-squat":"x-front-squat","x-1-25-rep-goblet-squat":"goblet-squat","x-1-25-rep-incline-barbell-bench-press":"x-incline-barbell-bench-press","x-1-25-rep-incline-close-grip-bench-press":"x-incline-close-grip-bench-press","x-1-25-rep-incline-dumbbell-bench-press":"x-incline-dumbbell-bench-press","x-1-25-rep-incline-wide-grip-bench-press":"x-incline-wide-grip-barbell-bench-press","x-1-25-rep-kettlebell-horn-curl":"x-kettlebell-horn-curl","x-1-25-rep-machine-leg-extension":"x-leg-extension","x-1-25-rep-overhead-squat":"x-overhead-squat","x-1-25-rep-prone-leg-curl":"x-lying-leg-curl","x-1-25-rep-push-up":"push-up","x-1-25-rep-reverse-ez-bar-curl":"x-reverse-ez-curl","x-1-25-rep-ring-dip":"x-ring-dip","x-1-25-rep-rope-triceps-pushdown":"x-triceps-pushdown-rope-attachment","x-1-25-rep-seated-calf-raise-machine":"x-seated-calf-raise","x-1-25-rep-single-leg-kneeling-leg-curl-machine":"x-single-leg-kneeling-leg-curl-machine","x-1-25-rep-suitcase-split-squat":"x-split-squat-with-dumbbell","x-1-25-rep-tall-kneeling-barbell-press":"x-tall-kneeling-barbell-press","x-2-point-bird-dog":"x-bird-dog","x-2-arm-dumbbell-overhead-squat":"x-overhead-dumbbell-squat","x-3-way-dumbbell-bench-press":"x-dumbbell-bench-press","x-4-way-hip-machine-abduction":"x-hip-abduction-machine","x-4-way-hip-machine-kickback":"x-machine-glute-kickback","x-45-degree-back-extension":"x-back-extension","x-45-degree-back-raise":"x-back-extension","x-90-90-bottoms-up-kettlebell-squat":"x-bottoms-up-goblet-squat","x-90-90-dumbbell-skull-crushers":"x-dumbbell-skull-crusher","x-90-90-legs-kettlebell-pullover":"x-kettlebell-pullover","x-90-degree-squat-hold":"x-squat-hold","x-ab-roller":"x-ab-wheel-rollout","x-ab-rollout":"x-ab-wheel-rollout","x-active-slow-arm-circle":"x-arm-circle","x-active-straight-arm-hang":"x-active-hang","x-adductor-groin-stretch":"x-adductor-stretch","x-advanced-kettlebell-windmill":"x-kettlebell-windmill","x-air-squat-hold":"x-squat-hold","x-air-squat-to-medicine-ball":"x-air-squat-to-box","x-alternate-hammer-curl":"x-dumbbell-hammer-curl","x-alternate-heel-touchers":"x-heel-taps","x-alternate-incline-dumbbell-curl":"x-incline-dumbbell-curl","x-alternating-arm-swing":"x-arm-swing","x-alternating-arnold-dumbbell-press":"x-arnold-press","x-alternating-band-floor-press":"x-band-floor-press","x-alternating-bent-over-dumbbell-row":"x-dumbbell-row","x-alternating-biceps-curl":"x-barbell-curl","x-alternating-cable-bench-press":"x-cable-bench-press-with-bar","x-alternating-cable-curl":"cable-curl","x-alternating-cable-shoulder-press":"x-cable-shoulder-press","x-alternating-cable-z-press":"x-cable-z-press","x-alternating-chest-fly-machine":"x-chest-fly-machine","x-alternating-cross-body-dumbbell-romanian-deadlift":"x-cross-body-dumbbell-romanian-deadlift","x-alternating-dead-bug":"x-dead-bug","x-alternating-deltoid-raise":"x-dumbbell-front-raise","x-alternating-dumbbell-arnold-z-press":"x-arnold-z-press","x-alternating-dumbbell-bench-press":"x-dumbbell-bench-press","x-alternating-dumbbell-chainsaw-row":"x-chainsaw-row","x-alternating-dumbbell-cross-body-curl":"x-cross-body-hammer-curl","x-alternating-dumbbell-curl":"x-dumbbell-curl","x-alternating-dumbbell-floor-press":"x-dumbbell-floor-press","x-alternating-dumbbell-front-raise":"x-dumbbell-front-raise","x-alternating-dumbbell-hammer-curl":"x-dumbbell-hammer-curl","x-alternating-dumbbell-hang-power-snatch":"x-dumbbell-hang-power-snatch","x-alternating-dumbbell-muscle-clean":"x-double-dumbbell-muscle-clean","x-alternating-dumbbell-overhead-press":"x-dumbbell-shoulder-press","x-alternating-dumbbell-power-snatch":"x-dumbbell-power-snatch","x-alternating-dumbbell-press":"x-dumbbell-shoulder-press","x-alternating-dumbbell-press-top-down":"x-dumbbell-shoulder-press","x-alternating-dumbbell-prone-row":"x-chest-supported-incline-dumbbell-row","x-alternating-dumbbell-push-jerk":"x-dumbbell-push-jerk","x-alternating-dumbbell-push-press":"x-dumbbell-push-press","x-alternating-dumbbell-snatch":"x-dumbbell-snatch","x-alternating-dumbbell-snatch-from-floor":"x-dumbbell-snatch","x-alternating-dumbbell-thruster":"x-dumbbell-thruster","x-alternating-dumbbell-z-press":"x-dumbbell-z-press","x-alternating-floor-press":"x-kettlebell-floor-press","x-alternating-goblet-box-step-up":"x-alternating-goblet-step-up","x-alternating-goblet-low-box-step-up":"x-alternating-goblet-step-up","x-alternating-hang-clean":"x-kettlebell-hang-clean","x-alternating-hanging-knee-raise":"x-hanging-knee-raise","x-alternating-incline-chest-press-machine":"x-incline-chest-press-machine","x-alternating-incline-dumbbell-hammer-curl":"x-incline-hammer-curl","x-alternating-kettlebell-bench-press":"x-kettlebell-bench-press","x-alternating-kettlebell-bent-row":"x-kettlebell-row","x-alternating-kettlebell-floor-press":"x-kettlebell-floor-press","x-alternating-kettlebell-half-snatch":"x-kettlebell-half-snatch","x-alternating-kettlebell-press":"x-kettlebell-press","x-alternating-kettlebell-prone-row":"x-kettlebell-prone-row","x-alternating-kettlebell-push-press":"x-kettlebell-push-press","x-alternating-kettlebell-row":"x-kettlebell-row","x-alternating-kettlebell-seated-press":"x-kettlebell-seated-press","x-alternating-kettlebell-snatch-from-floor":"x-kettlebell-snatch-from-floor","x-alternating-kettlebell-switch-snatch":"x-kettlebell-switch-snatch","x-alternating-kettlebell-thruster":"x-kettlebell-thruster","x-alternating-leg-extension-machine":"x-leg-extension","x-alternating-leg-lowering":"x-supine-leg-lowering","x-alternating-neutral-grip-dumbbell-press":"x-neutral-grip-dumbbell-overhead-press","x-alternating-pike-leg-lift":"x-pike-leg-lift","x-alternating-pronated-dumbbell-prone-row":"x-pronated-dumbbell-prone-row","x-alternating-prone-back-extension":"x-prone-back-extension","x-alternating-quadruped-plank-kettlebell-row":"x-quadruped-plank-kettlebell-row","x-alternating-seated-cable-chest-press":"x-seated-cable-chest-press","x-alternating-seated-leg-curl-machine":"x-seated-leg-curl","x-alternating-shoulder-press-machine":"x-machine-shoulder-military-press","x-alternating-single-arm-dumbbell-press":"x-dumbbell-shoulder-press","x-alternating-single-arm-russian-kettlebell-swing":"x-alternating-single-arm-kettlebell-swing","x-alternating-suitcase-low-box-step-up":"x-alternating-dumbbell-suitcase-step-up","x-alternating-supinated-dumbbell-prone-row":"x-supinated-dumbbell-prone-row","x-alternating-supinated-grip-dumbbell-press":"x-standing-supinated-grip-dumbbell-press","x-alternating-top-down-incline-chest-press-machine":"x-incline-chest-press-machine","x-alternating-v-up":"x-v-up","x-anchored-abmat-sit-up":"x-abmat-sit-up","x-anchored-feet-sit-up":"x-anchored-sit-up","x-anterior-rnt-dumbbell-split-squat":"x-split-squat-with-dumbbell","x-anterior-rnt-split-squat":"x-split-squat","x-anti-rotation-landmine":"x-landmine-russian-twist","x-anti-rotation-russian-twist":"x-russian-twist","x-arms-forward-hollow-body-hold":"x-hollow-hold","x-arms-overhead-squat":"x-overhead-squat","x-assisted-active-bent-arm-hang":"x-active-bent-arm-hang","x-assisted-cossack-squat":"x-assisted-cossack-lunge","x-assisted-dip-machine":"x-assisted-dip","x-assisted-parallel-pull-up":"x-assisted-neutral-grip-pull-up-machine","x-assisted-pull-up-negatives":"x-assisted-pull-up-machine","x-assisted-single-leg-romanian-deadlift":"x-single-leg-romanian-deadlift","x-assisted-supinated-grip-pull-up-machine":"x-assisted-underhand-pull-up","x-assisted-wide-grip-pull-up-machine":"x-assisted-wide-grip-pull-up","x-axle-bar-back-squat":"x-back-squat","x-axle-bar-front-rack-bulgarian-split-squat":"x-barbell-front-rack-bulgarian-split-squat","x-axle-bar-front-rack-front-foot-elevated-split-squat":"x-barbell-front-rack-front-foot-elevated-split-squat","x-axle-bar-front-rack-lunge":"x-barbell-front-rack-lunge","x-axle-bar-front-rack-reverse-lunge":"x-barbell-front-rack-reverse-lunge","x-axle-bar-front-rack-split-squat":"x-barbell-front-rack-split-squat","x-axle-bar-front-rack-walking-lunge":"x-barbell-front-rack-walking-lunge","x-axle-bar-front-squat":"x-front-squat","x-axle-bar-overhead-lunge":"x-barbell-overhead-lunge","x-axle-bar-overhead-reverse-lunge":"x-barbell-overhead-reverse-lunge","x-axle-bar-overhead-walking-lunge":"x-barbell-overhead-walking-lunge","x-b-stance-bodyweight-hip-thrust":"x-split-stance-hip-thrust","x-b-stance-deadlift":"x-staggered-stance-deadlift","x-back-fly-with-band":"x-band-reverse-fly","x-back-plank":"x-reverse-plank","x-back-rack-box-step-up":"x-barbell-step-up","x-back-rack-bulgarian-split-squat":"x-barbell-bulgarian-split-squat","x-back-rack-low-box-step-up":"x-barbell-step-up","x-back-rack-lunge":"x-barbell-lunge","x-back-rack-petersen-step-up":"x-back-rack-poliquin-step-up","x-back-rack-reverse-lunge":"x-barbell-reverse-lunge","x-back-rack-split-squat":"x-barbell-split-squat","x-back-rack-step-up":"x-barbell-step-up","x-back-rack-sumo-squat":"x-sumo-squat","x-back-squat-power-jerk-behind-the-neck":"x-back-squat-jerk-behind-the-neck","x-back-squat-to-box":"x-box-squat","x-back-support-barbell-strict-press":"x-seated-barbell-press","x-back-support-dumbbell-arnold-press":"x-seated-arnold-dumbbell-press","x-back-support-dumbbell-press":"x-seated-dumbbell-press","x-back-supported-dumbbell-press":"x-seated-dumbbell-press","x-back-supported-single-arm-arnold-press":"x-seated-single-arm-arnold-dumbbell-press","x-backwards-skater-band-walk":"x-skater-band-walk","x-band-90-degree-external-rotation":"x-external-rotation-with-band","x-band-assisted-elevator-bar-dip":"x-band-assisted-bar-dip","x-band-assisted-nordic-leg-curl":"x-band-assisted-nordic-curl","x-band-assisted-pronated-strict-pull-up":"x-band-assisted-pull-up","x-band-back-squat":"x-squat-with-band","x-band-bent-over-reverse-fly":"x-band-reverse-fly","x-band-chop-2":"x-band-chop","x-band-conventional-deadlift":"x-deadlift-with-band","x-band-hip-thrust":"x-band-barbell-hip-thrust","x-band-no-wall-slide":"x-band-wall-slide","x-band-prone-pass-through":"x-band-pass-through","x-band-pull-through-with-towel":"x-band-pull-through","x-band-shoulder-external-rotation":"x-external-rotation-with-band","x-band-shuffle":"x-band-lateral-walks","x-band-side-shuffle":"x-band-lateral-walks","x-band-split-stance-pallof-press":"x-band-standing-pallof-press","x-bar-dip":"x-strict-dip","x-bar-dip-stretch":"x-bottom-of-dip-stretch","x-bar-facing-burpee":"x-burpee-over-bar","x-barbell-bench-press-medium-grip":"x-barbell-bench-press","x-barbell-bent-over-row-pronated":"x-bent-over-barbell-row","x-barbell-curl-narrow-grip":"x-close-grip-standing-barbell-curl","x-barbell-front-rack-box-step-up":"x-barbell-front-rack-step-up","x-barbell-full-squat":"x-back-squat","x-barbell-incline-bench-press-medium-grip":"x-incline-barbell-bench-press","x-barbell-jm-press":"x-jm-press","x-barbell-lying-triceps-skull-crushers":"x-barbell-skull-crusher","x-barbell-narrow-grip-floor-press":"x-close-grip-barbell-floor-press","x-barbell-offset-curl":"x-barbell-curl","x-barbell-preacher-curl":"x-preacher-curl","x-barbell-rollout-from-bench":"x-barbell-ab-rollout","x-barbell-row":"x-bent-over-barbell-row","x-barbell-standing-curl":"x-barbell-curl","x-barbell-standing-wrist-curl":"x-barbell-wrist-curl","x-barbell-sumo-stance-good-morning":"x-sumo-good-morning","x-barbell-supinated-shoulder-front-raise":"x-ez-bar-underhand-front-raise","x-barbell-thruster":"x-thruster","x-behind-the-neck-snatch-grip-push-press":"x-snatch-push-press","x-belt-squat-machine-narrow-stance-squat":"x-belt-squat","x-belt-squat-machine-squat":"x-belt-squat","x-bench-crunch":"x-crunch","x-bench-pistol-squat":"x-single-leg-squat-to-box","x-bench-press-powerlifting":"x-barbell-bench-press","x-bench-row":"x-chest-supported-incline-dumbbell-row","x-bench-supported-glute-bridge":"x-hip-thrust","x-bent-hollow-flutter-kick":"x-hollow-body-flutter-kick","x-bent-knee-side-plank":"x-side-plank-off-knees","x-bent-lateral-raise":"x-rear-delt-fly","x-bent-row":"x-bent-over-barbell-row","x-bent-arm-barbell-pullover":"x-barbell-pullover","x-bent-arm-dumbbell-pullover":"x-dumbbell-pullover","x-bent-over-barbell-shrug":"x-barbell-bent-shrug","x-bent-over-double-dumbbell-row":"x-dumbbell-row","x-bent-over-dumbbell-rear-delt-raise-with-head-on-bench":"x-rear-delt-fly","x-bent-over-reverse-cable-fly":"x-cable-reverse-fly","x-bent-over-reverse-dumbbell-fly":"x-rear-delt-fly","x-bent-over-single-arm-long-bar-row":"x-single-arm-long-bar-row","x-bent-over-two-arm-long-bar-row":"x-t-bar-row-with-handle","x-bent-over-two-dumbbell-row-with-palms-in":"x-dumbbell-row","x-bent-over-weight-plate-reverse-fly":"x-bent-over-plate-reverse-fly","x-block-clean-pull-to-hold":"x-block-clean-pull","x-block-halting-clean-deadlift":"x-block-clean-deadlift","x-block-halting-snatch-deadlift":"x-block-snatch-deadlift","x-block-snatch-pull-to-hold":"x-block-snatch-pull","x-bodyweight-1-5-rep-bulgarian-split-squat":"x-bulgarian-split-squat","x-bodyweight-1-5-rep-lateral-squat":"x-lateral-squat","x-bodyweight-1-5-rep-squat-to-box":"x-air-squat-to-box","x-bodyweight-curtsy-drop-lunge":"x-curtsy-squat","x-bodyweight-cyclist-hack-squat":"x-cyclist-air-squat","x-bodyweight-short-step-walking-lunge":"x-bodyweight-walking-lunge","x-bodyweight-squat":"x-air-squat","x-bodyweight-squat-to-box":"x-air-squat-to-box","x-bottom-of-bar-dip-hold":"x-bottom-of-dip-hold","x-bottom-of-dip-isometric":"x-bottom-of-dip-hold","x-bottom-of-ring-row-hold":"x-ring-row-hold","x-bottom-of-squat-hold":"x-squat-hold","x-bottom-up-back-squat":"x-pin-back-squat","x-bottom-up-curl-eccentrics":"x-barbell-curl","x-bottom-up-front-squat":"x-pin-front-squat","x-bottoms-up-clean-from-the-hang-position":"x-kettlebell-bottoms-up-clean","x-box-air-squat":"x-air-squat-to-box","x-box-jump-into-squat-at-bottom":"x-box-jump-into-squat-at-top","x-box-step-up":"x-step-up","x-bradford-to-full-press":"x-bradford-press","x-burpee-no-jump-no-clap":"x-no-push-up-burpee","x-burpee-strict-chest-to-bar":"x-burpee-strict-chest-to-bar-pull-up","x-burpee-to-vertical-leap":"x-burpee-high-jump","x-burpee-with-no-overhead-clap":"x-no-push-up-burpee","x-butt-lift-bridge":"x-glute-bridge","x-butterfly-adduction":"x-hip-adduction-machine","x-cable-bent-fly":"x-bent-over-cable-chest-fly","x-cable-bent-shrug":"x-cable-shrug","x-cable-chest-fly":"x-cable-fly","x-cable-cross-body-lateral-raise":"x-cable-lateral-raise","x-cable-crossover":"x-cable-fly","x-cable-ez-bar-curl-wide-grip":"x-wide-grip-cable-ez-curl","x-cable-ez-curl":"x-cable-ez-bar-curl","x-cable-hammer-grip-curl":"x-cable-hammer-curl-rope-attachment","x-cable-kickback":"x-cable-glute-kickback","x-cable-knee-preacher-curl":"x-cable-preacher-curl","x-cable-pronated-grip-curl":"x-reverse-cable-curl","x-cable-rear-delt-fly":"x-cable-reverse-fly","x-cable-rope-curl":"x-cable-hammer-curl-rope-attachment","x-cable-rope-face-pull":"x-face-pull","x-cable-rope-overhead-triceps-extension":"x-overhead-cable-triceps-extension","x-cable-rope-triceps-extension":"x-cable-triceps-extension","x-cable-row-to-cuban-rotation":"x-cable-cuban-rotation","x-cable-row-to-single-arm-cuban-rotation":"x-cable-single-arm-cuban-rotation","x-cable-single-arm-rear-delt-raise":"x-single-arm-cable-reverse-fly","x-cable-underhand-front-raise":"x-cable-supinated-front-raise","x-cable-z-press-with-bar":"x-cable-z-press","x-calf-press":"x-leg-press-machine-calf-raise","x-calf-stretch-hands-against-wall":"x-calf-stretch-elbows-against-wall","x-cat-camel":"x-cat-cow","x-chain-back-squat":"x-squat-with-chains","x-chest-supported-alternating-dumbbell-curl":"x-dumbbell-spider-curl","x-chest-supported-alternating-dumbbell-hammer-curl":"x-chest-supported-dumbbell-hammer-curl","x-chest-supported-alternating-incline-dumbbell-row":"x-chest-supported-incline-dumbbell-row","x-chest-supported-dumbbell-curl":"x-dumbbell-spider-curl","x-chest-supported-row":"x-chest-supported-row-machine","x-chest-supported-top-down-dumbbell-curl":"x-dumbbell-spider-curl","x-chest-supported-top-down-dumbbell-hammer-curl":"x-chest-supported-dumbbell-hammer-curl","x-childss-pose":"x-childs-pose","x-clean-and-split-jerk":"x-clean-and-jerk","x-clean-deadlift-from-risers":"x-deficit-clean-grip-deadlift","x-clean-deadlift-on-riser":"x-deficit-clean-grip-deadlift","x-clean-from-blocks":"x-block-clean","x-clean-long-pull":"x-clean-pull","x-clean-pull-on-riser":"x-deficit-clean-pull","x-clean-pull-to-hip":"x-clean-pull","x-clean-pull-to-hold":"x-clean-pull","x-clean-segment-deadlift":"x-clean-deadlift","x-clean-segment-deadlift-on-riser":"x-deficit-clean-grip-deadlift","x-clean-segment-pull":"x-clean-pull","x-clean-segment-pull-on-riser":"x-deficit-clean-pull","x-clean-short-pull":"x-clean-pull","x-clean-speed-pull":"x-clean-pull","x-clean-stage-pull":"x-clean-pull","x-clean-stick-high-pull":"x-clean-high-pull","x-clean-with-no-contact":"x-clean","x-clean-with-no-jump":"x-clean","x-clean-with-no-jump-no-contact":"x-clean","x-clean-with-no-jump-on-riser":"x-clean-on-riser","x-clean-grip-overhead-squat":"x-close-grip-overhead-squat","x-clean-grip-upright-row":"x-upright-barbell-row","x-clean-jerk":"x-clean-and-jerk","x-close-stance-dumbbell-front-squat":"x-dumbbell-front-squat","x-close-grip-dumbbell-floor-press":"x-dumbbell-neutral-grip-floor-press","x-close-grip-dumbbell-press":"x-dumbbell-bench-press-with-neutral-grip","x-close-grip-hang-muscle-snatch":"x-hang-muscle-snatch","x-concentric-jerk-behind-the-neck-olympic-weightlifting":"x-behind-the-neck-split-jerk","x-concentric-power-jerk":"x-push-jerk","x-concentric-split-jerk":"x-split-jerk","x-contralateral-dumbbell-overhead-reverse-lunge":"x-dumbbell-single-arm-overhead-reverse-lunge","x-contralateral-dumbbell-split-squat":"x-single-arm-dumbbell-suitcase-split-squat","x-contralateral-kettlebell-step-up":"x-kettlebell-single-arm-step-up","x-conventional-deadlift":"x-deadlift","x-cossack-lateral-lunge":"x-cossack-squat","x-cossack-lunge":"x-cossack-squat","x-counterbalance-pistol":"x-pistol-squat","x-crawl":"x-bear-crawl","x-crawl-shoulder-taps":"x-plank-shoulder-taps","x-cross-body-deadlift":"x-cross-body-romanian-deadlift","x-cross-chop":"x-standing-cable-wood-chop","x-crunch-legs-on-stability-ball":"x-stability-ball-crunch","x-crush-grip-bent-over-kettlebell-row":"x-kettlebell-row","x-crush-grip-dumbbell-skull-crushers":"x-dumbbell-skull-crusher","x-crush-grip-kettlebell-hollow-hold":"x-double-kettlebell-hollow-hold","x-crush-grip-kettlebell-row":"x-kettlebell-row","x-crush-grip-tall-kneeling-pallof-press":"x-kettlebell-horn-pallof-press","x-crush-grip-tall-kneeling-press":"x-kettlebell-goblet-tall-kneeling-press","x-cyclist-1-25-rep-back-squat":"x-cyclist-back-squat","x-decline-alternating-dumbbell-bench-press":"x-decline-dumbbell-bench-press","x-decline-anti-rotation-russian-twist":"x-decline-russian-twist","x-decline-dumbbell-bench-press-with-twist":"x-decline-dumbbell-bench-press","x-decline-dumbbell-fly-with-twist":"x-decline-dumbbell-fly","x-decline-dumbbell-neutral-grip-fly":"x-decline-dumbbell-fly","x-decline-dumbbell-pec-fly":"x-decline-dumbbell-fly","x-decline-narrow-grip-bench-press":"x-decline-close-grip-barbell-bench-press","x-decline-single-arm-dumbbell-neutral-grip-fly":"x-decline-single-arm-dumbbell-fly","x-deficit-double-kettlebell-sumo-squat":"x-kettlebell-sumo-deficit-squat","x-deficit-elevator-push-up":"x-deficit-push-up","x-deficit-goblet-cossack-squat":"x-deficit-goblet-cossack-lunge","x-deficit-kettlebell-bell-grip-push-up":"x-kettlebell-deficit-push-up","x-deficit-segment-clean-deadlift":"x-deficit-clean-grip-deadlift","x-deficit-segment-snatch-deadlift":"x-deficit-snatch-deadlift","x-depth-jump-leap":"x-depth-jump","x-dip-chest-version":"x-strict-dip","x-dip-clean":"x-hang-clean","x-dip-clean-pull":"x-hang-clean-pull","x-dip-muscle-clean":"x-hang-muscle-clean","x-dip-muscle-snatch":"x-hang-muscle-snatch","x-dip-power-clean":"x-hang-power-clean","x-dip-power-snatch":"x-hang-power-snatch","x-dip-snatch":"x-hang-snatch","x-dip-snatch-pull":"x-hang-snatch-pull","x-dip-triceps-version":"x-strict-dip","x-double-cable-front-raise":"x-front-cable-raise","x-double-dumbbell-bent-over-elbowing-row":"x-bent-over-elbowing-row","x-double-dumbbell-clean-from-floor":"x-dumbbell-clean","x-double-dumbbell-hollow-rocks":"x-dumbbell-hollow-rock","x-double-dumbbell-overhead-reverse-lunge":"x-dumbbell-overhead-reverse-lunge","x-double-dumbbell-overhead-walking-lunge":"x-dumbbell-overhead-walking-lunge","x-double-dumbbell-push-jerk":"x-dumbbell-push-jerk","x-double-dumbbell-row":"x-dumbbell-row","x-double-dumbbell-snatch-from-floor":"x-double-dumbbell-snatch","x-double-dumbbell-split-jerk":"x-dumbbell-split-jerk","x-double-dumbbell-strict-press":"x-dumbbell-shoulder-press","x-double-dumbbell-suitcase-reverse-lunge":"x-dumbbell-reverse-lunge","x-double-dumbbell-suitcase-squat":"x-dumbbell-squat","x-double-dumbbell-sumo-squat":"x-dumbbell-sumo-squat","x-double-dumbbell-triceps-kickback":"x-dumbbell-triceps-kickback","x-double-dumbbell-upright-row":"x-dumbbell-upright-row","x-double-hand-landmine-push-press":"x-landmine-push-press","x-double-hike-kettlebell-clean":"x-double-kettlebell-clean","x-double-kettlebell-band-sumo-deadlift":"x-double-kettlebell-sumo-deadlift","x-double-kettlebell-bench-press":"x-kettlebell-bench-press","x-double-kettlebell-clean-from-floor":"x-double-kettlebell-clean","x-double-kettlebell-dead-bug":"x-kettlebell-dead-bug","x-double-kettlebell-elevator-strict-press":"x-kettlebell-press","x-double-kettlebell-front-rack-squat":"x-front-rack-kettlebell-squat","x-double-kettlebell-front-rack-step-up":"x-front-rack-kettlebell-step-up","x-double-kettlebell-gorilla-row":"x-kettlebell-gorilla-row","x-double-kettlebell-hollow-body-pullover":"x-hollow-body-kettlebell-pullover","x-double-kettlebell-jefferson-curl":"x-kettlebell-jefferson-curl","x-double-kettlebell-overhead-box-step-up":"x-double-kettlebell-overhead-step-up","x-double-kettlebell-overhead-press":"x-kettlebell-press","x-double-kettlebell-overhead-reverse-lunge":"x-kettlebell-overhead-reverse-lunge","x-double-kettlebell-overhead-walking-lunge":"x-kettlebell-overhead-walking-lunge","x-double-kettlebell-push-jerk":"x-double-kettlebell-jerk","x-double-kettlebell-push-press":"x-kettlebell-push-press","x-double-kettlebell-rack-box-squat":"x-kettlebell-rack-box-squat","x-double-kettlebell-rack-cossack-squat":"x-kettlebell-front-rack-cossack-lunge","x-double-kettlebell-rack-cyclist-squat":"x-front-rack-kettlebell-cyclist-squat","x-double-kettlebell-rack-reverse-lunge":"x-kettlebell-front-rack-reverse-lunge","x-double-kettlebell-rack-split-squat":"x-kettlebell-front-rack-split-squat","x-double-kettlebell-row":"x-kettlebell-row","x-double-kettlebell-seesaw-press":"x-kettlebell-press","x-double-kettlebell-snatch-from-floor":"x-double-kettlebell-snatch","x-double-kettlebell-snatch-high-pull":"x-double-kettlebell-high-pull","x-double-kettlebell-squat-clean-thruster":"x-kettlebell-squat-clean-thruster","x-double-kettlebell-sumo-romanian-deadlift":"x-sumo-kettlebell-romanian-deadlift","x-double-seated-arnold-press":"x-seated-arnold-dumbbell-press","x-double-seated-dumbbell-strict-press":"x-seated-dumbbell-press","x-down-dog-handstand-push-up":"x-downward-dog-push-up","x-downward-facing-dog":"x-downward-dog","x-dumbbell-alternating-preacher-curl":"x-dumbbell-preacher-curl","x-dumbbell-bench-press-with-twist":"x-dumbbell-bench-press","x-dumbbell-bench-wrist-curl":"x-dumbbell-wrist-curl","x-dumbbell-bent-arm-lateral-raise":"x-dumbbell-lateral-raise","x-dumbbell-bent-row-rear-delt-fly":"x-rear-delt-fly","x-dumbbell-bent-over-lateral-raise":"x-rear-delt-fly","x-dumbbell-bent-over-row-to-hip":"x-dumbbell-row","x-dumbbell-biceps-curl-eccentrics":"x-dumbbell-curl","x-dumbbell-burpee-to-power-clean":"x-dumbbell-burpee-power-clean","x-dumbbell-chest-fly":"x-dumbbell-fly","x-dumbbell-chest-press":"x-dumbbell-bench-press","x-dumbbell-cross-body-deadlift":"x-cross-body-dumbbell-romanian-deadlift","x-dumbbell-crush-grip-triceps-extension":"x-dumbbell-overhead-triceps-extension","x-dumbbell-crush-press":"x-hex-press","x-dumbbell-cuban-press":"x-cuban-press","x-dumbbell-curl-with-a-twist":"x-dumbbell-curl","x-dumbbell-curtsy-drop-lunge":"x-dumbbell-curtsy-squat","x-dumbbell-death-march":"x-death-march","x-dumbbell-external-rotation":"x-external-rotation","x-dumbbell-floor-press-with-twist":"x-dumbbell-floor-press","x-dumbbell-fly-with-twist":"x-dumbbell-fly","x-dumbbell-forearm-hammer-curl":"x-dumbbell-hammer-curl","x-dumbbell-forward-lunge":"x-dumbbell-lunge","x-dumbbell-front-rack-box-squat":"x-front-rack-squat-to-box","x-dumbbell-front-rack-curtsy-squat":"x-front-rack-curtsy-squat","x-dumbbell-front-rack-lunge":"x-front-rack-lunge","x-dumbbell-front-side-raise":"x-dumbbell-lateral-to-front-raise","x-dumbbell-goblet-curtsy-drop-lunge":"x-dumbbell-goblet-curtsy-lunge","x-dumbbell-goblet-curtsy-squat":"x-dumbbell-goblet-curtsy-lunge","x-dumbbell-incline-bench-row":"x-chest-supported-incline-dumbbell-row","x-dumbbell-incline-row":"x-chest-supported-incline-dumbbell-row","x-dumbbell-lying-rear-lateral-raise":"x-incline-bench-rear-delt-fly","x-dumbbell-narrow-grip-chest-press":"x-dumbbell-bench-press-with-neutral-grip","x-dumbbell-narrow-grip-floor-press":"x-dumbbell-neutral-grip-floor-press","x-dumbbell-neutral-grip-fly":"x-dumbbell-fly","x-dumbbell-oblique-side-bend":"x-dumbbell-side-bend","x-dumbbell-pec-fly":"x-dumbbell-fly","x-dumbbell-power-clean-and-jerk":"x-dumbbell-clean-and-jerk","x-dumbbell-power-jerk":"x-dumbbell-push-jerk","x-dumbbell-press":"x-dumbbell-shoulder-press","x-dumbbell-prone-incline-curl":"x-dumbbell-spider-curl","x-dumbbell-prone-row":"x-chest-supported-incline-dumbbell-row","x-dumbbell-rear-lateral-raise":"x-rear-delt-fly","x-dumbbell-rnt-split-squat":"x-split-squat-with-dumbbell","x-dumbbell-seesaw-bent-over-row":"x-dumbbell-row","x-dumbbell-seesaw-row":"x-dumbbell-row","x-dumbbell-short-lunge":"x-dumbbell-lunge","x-dumbbell-short-reverse-lunge":"x-dumbbell-reverse-lunge","x-dumbbell-short-split-squat":"x-split-squat-with-dumbbell","x-dumbbell-short-step-walking-lunge":"x-dumbbell-walking-lunge","x-dumbbell-shoulder-front-raise":"x-dumbbell-front-raise","x-dumbbell-single-arm-front-rack-walking-lunge":"x-single-arm-dumbbell-rack-walking-lunge","x-dumbbell-single-arm-overhead-bulgarian-split-squat":"x-single-arm-overhead-bulgarian-split-squat","x-dumbbell-single-arm-shoulder-press":"x-single-arm-dumbbell-press","x-dumbbell-single-leg-hip-bridge":"x-dumbbell-single-leg-glute-bridge","x-dumbbell-standing-wrist-curl":"x-dumbbell-wrist-curl","x-dumbbell-suitcase-box-step-up":"x-dumbbell-step-up","x-dumbbell-suitcase-curtsy-drop-lunge":"x-dumbbell-curtsy-squat","x-dumbbell-suitcase-deficit-split-squat":"x-dumbbell-deficit-split-squat","x-dumbbell-suitcase-forward-lunge":"x-dumbbell-lunge","x-dumbbell-suitcase-jump-squat":"x-dumbbell-jump-squat","x-dumbbell-suitcase-russian-step-up":"x-dumbbell-russian-step-up","x-dumbbell-suitcase-split-squat":"x-split-squat-with-dumbbell","x-dumbbell-suitcase-standing-calf-raise":"x-calf-raise-on-a-dumbbell","x-dumbbell-tate-press":"x-tate-press","x-dumbbell-three-point-row-to-hip":"x-dumbbell-three-point-row","x-dumbbell-torso-row":"x-dumbbell-row","x-dumbbell-triceps-extension":"x-dumbbell-overhead-triceps-extension","x-dumbbell-triceps-extension-pronated-grip":"x-dumbbell-skull-crusher","x-dynamic-seated-box-jump":"x-seated-box-jump","x-eccentric-handstand-push-up":"x-handstand-push-up-negatives","x-eccentric-pull-up":"x-negative-pull-up","x-eccentric-push-up":"x-negative-push-up","x-eccentric-ring-muscle-up":"x-ring-muscle-up-negative","x-eccentric-single-arm-dumbbell-preacher-curl":"x-single-arm-dumbbell-preacher-curl","x-eccentric-single-leg-cable-romanian-deadlift":"x-single-leg-cable-romanian-deadlift","x-eccentric-single-leg-single-arm-cable-romanian-deadlift":"x-single-leg-single-arm-cable-romanian-deadlift","x-elevated-hip-thrust":"x-hip-thrust","x-elevated-push-up":"x-incline-push-up","x-elevator-air-squat":"x-air-squat","x-elevator-back-squat":"x-back-squat","x-elevator-dip":"x-strict-dip","x-elevator-dumbbell-curl":"x-dumbbell-curl","x-elevator-front-squat":"x-front-squat","x-elevator-goblet-squat":"goblet-squat","x-elevator-hand-stand-push-up":"x-handstand-push-up","x-elevator-handstand-push-up-negative":"x-handstand-push-up-negatives","x-elevator-push-up":"push-up","x-elevator-ring-dip":"x-ring-dip","x-elevator-ring-row":"x-ring-row","x-elevator-single-arm-dumbbell-press":"x-single-arm-dumbbell-press","x-elevator-squat":"x-air-squat","x-elevator-strict-pull-up":"x-pull-up","x-extended-plank":"x-high-plank","x-extended-plank-march":"x-plank-march","x-extended-range-single-arm-kettlebell-floor-press":"x-single-arm-kettlebell-floor-press","x-extended-side-plank":"x-side-plank","x-external-dumbbell-lateral-raise":"x-dumbbell-lateral-raise","x-ez-bar-curl-narrow-grip":"x-close-grip-ez-bar-curl","x-ez-bar-triceps-pushdown":"x-ez-triceps-pushdown","x-ez-curl":"x-ez-bar-curl","x-farmers-walk":"x-farmers-carry","x-feet-forward-smith-squat":"x-smith-machine-squat","x-feet-supported-bulgarian-ring-dip":"x-bulgarian-ring-dip","x-flat-bench-dumbbell-fly":"x-dumbbell-fly","x-flat-bench-fly-press":"x-dumbbell-eccentric-fly-to-press","x-flat-bench-lying-leg-raise":"x-lying-straight-leg-raise","x-flat-bench-reverse-crunch":"x-reverse-crunch","x-flat-dumbbell-bench-press":"x-dumbbell-bench-press","x-flat-dumbbell-fly":"x-dumbbell-fly","x-flat-dumbbell-press-fly":"x-dumbbell-eccentric-fly-to-press","x-flat-hammer-machine-press":"x-chest-press-machine","x-flat-footed-clean-pull":"x-clean-pull","x-flat-footed-clean-pull-to-hold":"x-clean-pull","x-flat-footed-snatch-pull":"x-snatch-pull","x-flat-footed-snatch-pull-to-hold":"x-snatch-pull","x-flexor-incline-dumbbell-curl":"x-incline-dumbbell-curl","x-floating-clean":"x-clean","x-floating-clean-deadlift":"x-clean-deadlift","x-floating-clean-deadlift-on-riser":"x-deficit-clean-grip-deadlift","x-floating-clean-pull":"x-clean-pull","x-floating-clean-pull-on-riser":"x-deficit-clean-pull","x-floating-halting-clean-deadlift":"x-clean-deadlift","x-floating-halting-clean-deadlift-on-riser":"x-deficit-clean-grip-deadlift","x-floating-halting-snatch-deadlift":"x-snatch-deadlift","x-floating-halting-snatch-deadlift-on-riser":"x-deficit-snatch-deadlift","x-floating-hang-clean":"x-hang-clean","x-floating-power-clean":"x-power-clean","x-floating-power-snatch":"x-power-snatch","x-floating-snatch":"x-snatch","x-floating-snatch-deadlift":"x-snatch-deadlift","x-floating-snatch-deadlift-on-riser":"x-deficit-snatch-deadlift","x-floating-snatch-pull":"x-snatch-pull","x-floating-snatch-pull-on-riser":"x-deficit-snatch-pull","x-floor-glute-ham-raise":"x-nordic-curl","x-forearm-plank":"x-plank","x-forward-lunge":"x-lunge","x-frankenstein-squat":"x-front-squat","x-freehand-jump-squat":"x-jump-squat","x-frog-stretch":"x-frog","x-front-elbow-plank":"x-plank","x-front-rack-contralateral-carry":"x-single-arm-dumbbell-front-rack-carry","x-front-rack-dumbbell-1-25-rep-squat":"x-dumbbell-front-squat","x-front-rack-dumbbell-elevator-squat":"x-dumbbell-front-squat","x-front-rack-dumbbell-squat":"x-dumbbell-front-squat","x-front-rack-dumbbell-walking-lunge":"x-front-rack-walking-lunge","x-front-rack-kettlebell-1-25-rep-squat":"x-front-rack-kettlebell-squat","x-front-rack-kettlebell-elevator-squat":"x-front-rack-kettlebell-squat","x-front-squat-power-jerk":"x-front-squat-jerk","x-front-squat-clean-grip":"x-front-squat","x-front-squat-cross-grip":"x-front-squat","x-front-squat-with-double-kettlebell":"x-front-rack-kettlebell-squat","x-front-two-dumbbell-raise":"x-dumbbell-front-raise","x-full-clean":"x-clean","x-full-hang-snatch":"x-hang-snatch","x-full-range-of-motion-lat-pulldown":"lat-pulldown","x-full-snatch":"x-snatch","x-full-squat-burpee":"x-burpee","x-ghd-anti-rotation-russian-twist":"x-ghd-russian-twist","x-ghd-reverse-hypers":"x-reverse-hyper","x-ghd-sit-up-anti-rotation-russian-twist":"x-ghd-sit-up-russian-twist","x-glute-bridge-barbell-pullover":"x-barbell-pullover","x-glute-bridge-dumbbell-pullover":"x-dumbbell-pullover","x-glute-bridge-dumbbell-skull-crusher":"x-dumbbell-skull-crusher","x-glute-bridge-kettlebell-pullover":"x-kettlebell-pullover","x-glute-bridge-narrow-grip-floor-press":"x-close-grip-barbell-floor-press","x-glute-ham-bridge-walkout":"x-hamstring-walkout","x-goblet-b-stance-squat":"x-kickstand-goblet-squat","x-goblet-cossack-lunge":"x-goblet-cossack-squat","x-goblet-curtsy-drop-lunge":"x-goblet-curtsy-squat","x-goblet-deficit-rnt-reverse-lunge":"x-goblet-reverse-lunge-from-riser","x-goblet-kettlebell-wall-sit":"x-goblet-wall-sit","x-goblet-one-foot-behind-squat":"x-leg-behind-goblet-squat","x-goblet-pistol-negatives":"x-goblet-pistol-squat","x-goblet-squat-to-box":"x-box-goblet-squat","x-goblet-upright-row":"x-kettlebell-upright-row","x-gorilla-row-top-down":"x-kettlebell-gorilla-row","x-guillotine-press":"x-barbell-guillotine-bench-press","x-half-saddle-stretch-2":"x-half-saddle-stretch","x-half-kneeling-cross-chop":"x-half-kneeling-chop","x-half-kneeling-dumbbell-curl":"x-split-stance-dumbbell-curl","x-half-kneeling-kettlebell-eccentric-biceps-curl":"x-tall-kneeling-single-arm-kettlebell-curl","x-half-kneeling-landmine-mixed-rack-press":"x-landmine-half-kneeling-press","x-half-kneeling-single-arm-cable-row":"x-single-arm-cable-row","x-half-kneeling-single-arm-kettlebell-press":"x-half-kneeling-kettlebell-press","x-half-kneeling-top-down-cable-overhead-press":"x-half-kneeling-cable-overhead-press-with-bar","x-halting-clean-deadlift-on-riser":"x-deficit-clean-grip-deadlift","x-halting-clean-grip-deadlift":"x-clean-deadlift","x-halting-snatch-deadlift-on-riser":"x-deficit-snatch-deadlift","x-halting-snatch-grip-deadlift":"x-snatch-deadlift","x-hammer-grip-incline-dumbbell-bench-press":"x-incline-dumbbell-neutral-grip-bench-press","x-hammer-high-row":"x-neutral-grip-high-row-machine","x-hammer-machine-chest-press":"x-chest-press-machine","x-hammer-ring-biceps-curl":"x-ring-biceps-curl","x-hammerhead-overhead-triceps-extension":"x-barbell-overhead-triceps-extension","x-hand-stand-push-up":"x-handstand-push-up","x-hands-elevated-push-up":"x-incline-push-up","x-hands-on-bench-triceps-push-up":"x-hands-on-bench-narrow-grip-push-up","x-hang-alternating-dumbbell-snatch":"x-hang-dumbbell-snatch","x-hang-clean-below-the-knees":"x-hang-clean","x-hang-power-snatch-below-knee":"x-hang-power-snatch","x-hang-snatch-below-knees":"x-hang-snatch","x-hang-squat-clean":"x-hang-clean","x-hang-squat-clean-below-knee":"x-hang-clean","x-hang-squat-snatch":"x-hang-snatch","x-hang-squat-snatch-below-knee":"x-hang-snatch","x-hanging-bent-knee-leg-raise":"x-hanging-knee-raise","x-hanging-knee-tuck":"x-hanging-knee-raise","x-hanging-straight-leg-raise":"x-hanging-leg-raise","x-head-support-dumbbell-bent-over-row":"x-dumbbell-row","x-head-supported-rear-delt-fly":"x-rear-delt-fly","x-headstand-hold":"x-headstand","x-heavy-barbell-deadlift":"x-deadlift","x-heavy-kettlebell-goblet-squat":"goblet-squat","x-heel-elevated-box-pistol-negative":"x-box-pistol-negatives","x-heel-elevated-pistol-negatives":"x-eccentric-pistol","x-heel-sit-arnold-press":"x-tall-kneeling-arnold-dumbbell-press","x-heel-sit-dumbbell-press":"x-tall-kneeling-dumbbell-press","x-heel-sit-landmine-press":"x-landmine-tall-kneeling-press","x-heel-sit-single-arm-dumbbell-press":"x-single-arm-tall-kneeling-dumbbell-press","x-high-bar-good-morning":"x-good-morning","x-high-bar-squat":"x-high-bar-back-squat","x-high-hang-clean":"x-hang-clean","x-high-hang-muscle-clean":"x-hang-muscle-clean","x-high-hang-muscle-snatch":"x-hang-muscle-snatch","x-high-hang-power-clean":"x-hang-power-clean","x-high-hang-snatch":"x-hang-snatch","x-high-hang-snatch-high-pull":"x-low-hang-snatch-high-pull","x-high-incline-dumbbell-bench-press":"x-incline-dumbbell-bench-press","x-high-incline-dumbbell-curl":"x-incline-dumbbell-curl","x-high-incline-dumbbell-hammer-curl":"x-incline-hammer-curl","x-high-incline-dumbbell-press":"x-incline-dumbbell-bench-press","x-high-incline-single-arm-dumbbell-bench-press":"x-single-arm-incline-dumbbell-bench-press","x-high-incline-single-arm-dumbbell-curl":"x-incline-single-arm-dumbbell-curl","x-high-knee-single-unders":"x-single-unders","x-high-plank-hold":"x-high-plank","x-high-step-up":"x-step-up","x-hip-abduction-machine-lean-back":"x-hip-abduction-machine","x-hip-abduction-machine-lean-forward":"x-hip-abduction-machine","x-hip-bridge":"x-glute-bridge","x-hip-bridge-dumbbell-floor-press":"x-glute-bridge-dumbbell-floor-press","x-hip-clean":"x-hang-clean","x-hip-lift-dumbbell-floor-press":"x-glute-bridge-dumbbell-floor-press","x-hip-power-clean":"x-hang-power-clean","x-hip-power-snatch":"x-hang-power-snatch","x-hip-snatch":"x-hang-snatch","x-hip-thrust-glute-drive-machine":"x-hip-thrust-machine","x-hip-thrust-with-knees-band":"x-band-barbell-hip-thrust","x-hollow-body-hold":"x-hollow-hold","x-hollow-dumbbell-pullover":"x-hollow-body-dumbbell-pullover","x-hollow-hold-dumbbell-pullover":"x-hollow-body-dumbbell-pullover","x-horn-grip-goblet-carry":"x-goblet-carry","x-horn-grip-narrow-stance-squat":"goblet-squat","x-incline-alternating-dumbbell-bench-press":"x-incline-dumbbell-bench-press","x-incline-bench-alternating-dumbbell-curl":"x-incline-dumbbell-curl","x-incline-bench-dumbbell-face-pull":"x-incline-dumbbell-face-pull","x-incline-bench-dumbbell-hammer-curl":"x-incline-hammer-curl","x-incline-bench-fly-press":"x-incline-dumbbell-eccentric-fly-to-press","x-incline-cable-fly":"x-incline-bench-cable-fly","x-incline-cable-press":"x-incline-cable-chest-press","x-incline-dumbbell-bench-press-with-twist":"x-incline-dumbbell-bench-press","x-incline-dumbbell-bench-with-palms-facing-in":"x-incline-dumbbell-neutral-grip-bench-press","x-incline-dumbbell-crush-press":"x-incline-hex-press","x-incline-dumbbell-fly-with-a-twist":"x-incline-dumbbell-fly","x-incline-dumbbell-lateral-raise":"x-incline-bench-lateral-raise","x-incline-dumbbell-neutral-grip-fly":"x-incline-dumbbell-fly","x-incline-dumbbell-pec-fly":"x-incline-dumbbell-fly","x-incline-dumbbell-press":"x-incline-dumbbell-bench-press","x-incline-dumbbell-press-fly":"x-incline-dumbbell-eccentric-fly-to-press","x-incline-dumbbell-prone-row":"x-chest-supported-incline-dumbbell-row","x-incline-dumbbell-triceps-extension":"x-dumbbell-incline-skull-crusher","x-incline-inner-biceps-curl":"x-incline-dumbbell-curl","x-incline-narrow-grip-bench-press":"x-incline-close-grip-bench-press","x-incline-push-up-close-grip":"x-hands-on-bench-narrow-grip-push-up","x-incline-push-up-medium":"x-incline-push-up","x-incline-push-up-on-bar":"x-incline-push-up","x-incline-push-up-on-bench":"x-incline-push-up","x-incline-single-arm-dumbbell-fly-with-twist":"x-incline-single-arm-dumbbell-fly","x-incline-single-arm-dumbbell-neutral-grip-fly":"x-incline-single-arm-dumbbell-fly","x-incline-slow-mountain-climber":"x-incline-mountain-climber","x-internal-dumbbell-lateral-raise":"x-dumbbell-lateral-raise","x-ipsilateral-dumbbell-overhead-step-up":"x-contralateral-dumbbell-overhead-step-up","x-ipsilateral-kettlebell-suitcase-split-squat":"x-single-arm-kettlebell-suitcase-split-squat","x-jack-knife":"x-v-up","x-jackknife-sit-up":"x-v-up","x-jerk-behind-the-neck-from-split":"x-behind-the-neck-split-jerk","x-jerk-from-split":"x-split-jerk","x-jerk-rack-support":"x-jerk-support","x-jerk-rhythm-dip":"x-jerk-dip","x-jump-to-split":"x-split-jump","x-jumping-back-squat":"x-back-squat-jump","x-jumping-push-up":"x-plyo-push-up","x-jumping-quarter-back-squat":"x-quarter-back-squat-jump","x-kettlebell-bottoms-up-squat":"x-bottoms-up-goblet-squat","x-kettlebell-clean-from-floor":"x-kettlebell-dead-clean","x-kettlebell-crush-grip-biceps-curl":"x-kettlebell-horn-curl","x-kettlebell-front-rack-bulgarian-split-squat":"x-kettlebell-rack-bulgarian-split-squat","x-kettlebell-front-rack-deficit-split-squat":"x-kettlebell-rack-deficit-split-squat","x-kettlebell-front-rack-forward-lunge":"x-kettlebell-front-rack-lunge","x-kettlebell-goblet-curtsy-drop-lunge":"x-goblet-curtsy-squat","x-kettlebell-goblet-forward-lunge":"x-goblet-lunge","x-kettlebell-goblet-jump-squat":"x-goblet-jump-squat","x-kettlebell-goblet-squat":"goblet-squat","x-kettlebell-horn-grip-carry":"x-goblet-carry","x-kettlebell-horn-grip-goblet-hold":"x-goblet-squat-hold","x-kettlebell-mixed-rack-suitcase-step-up":"x-mixed-rack-kettlebell-step-up","x-kettlebell-overhead-extension":"x-kettlebell-overhead-triceps-extension","x-kettlebell-pistol":"x-goblet-pistol-squat","x-kettlebell-plank-row":"x-kettlebell-renegade-row","x-kettlebell-seesaw-press":"x-kettlebell-press","x-kettlebell-seesaw-row":"x-kettlebell-row","x-kettlebell-shoulder-press":"x-kettlebell-press","x-kettlebell-single-arm-front-rack-reverse-lunge":"x-single-arm-kettlebell-rack-reverse-lunge","x-kettlebell-single-arm-front-rack-walking-lunge":"x-single-arm-kettlebell-rack-walking-lunge","x-kettlebell-single-arm-push-jerk":"x-single-arm-kettlebell-jerk","x-kettlebell-single-leg-deadlift":"single-leg-rdl","x-kettlebell-single-leg-single-arm-romanian-deadlift":"single-leg-rdl","x-kettlebell-suitcase-box-step-up":"x-kettlebell-step-up","x-kettlebell-suitcase-deadlift":"x-double-kettlebell-deadlift","x-kettlebell-suitcase-reverse-lunge":"x-kettlebell-reverse-lunge","x-kettlebell-suitcase-split-squat":"split-squat","x-kettlebell-windmill-press":"x-windmill-press","x-kickstand-pistol-squat":"x-curtsy-squat-kickstand-pistol-squat","x-kickstand-single-arm-swing":"one-arm-swing","x-kickstand-single-leg-romanian-deadlift":"x-staggered-stance-romanian-deadlift","x-kipping-alternating-knee-to-elbow":"x-kipping-knee-to-elbow","x-knee-band-back-squat":"x-back-squat","x-knee-band-front-squat":"x-front-squat","x-knee-band-goblet-squat":"x-band-goblet-squat","x-knee-to-chest-stretch":"x-one-knee-to-chest-stretch","x-kneeling-back-squat":"x-kneeling-squat","x-kneeling-cable-crunch":"x-cable-crunch","x-kneeling-cable-face-pull":"x-face-pull","x-kneeling-cable-triceps-extension":"x-overhead-cable-triceps-extension","x-kneeling-dumbbell-three-point-elbowing-row":"x-dumbbell-three-point-elbowing-row","x-kneeling-dumbbell-three-point-row":"x-dumbbell-three-point-row","x-kneeling-dumbbell-three-point-row-to-reverse-fly":"x-dumbbell-three-point-row-to-reverse-fly","x-kneeling-windmill":"x-standing-windmill","x-knees-band-barbell-hip-thrust":"x-band-barbell-hip-thrust","x-l-hang-from-bar":"x-l-hang","x-l-pull-up":"x-l-sit-pull-up","x-l-sit-on-rings":"x-ring-l-sit","x-landmine-180s":"x-landmine-russian-twist","x-landmine-b-stance-romanian-deadlift":"x-split-stance-landmine-romanian-deadlift","x-landmine-low-handle-cossack-lunge":"x-landmine-low-handle-cossack-squat","x-landmine-mixed-rack-press":"x-landmine-standing-press","x-landmine-oblique-twist":"x-landmine-russian-twist","x-landmine-row-with-towel":"x-landmine-row-with-handle","x-lat-pulldown-to-chest":"lat-pulldown","x-lean-away-pull-up-on-bar":"x-lean-away-pull-up","x-lean-in-dumbbell-lateral-raise":"x-dumbbell-lateral-raise","x-leanaway-lateral-raise":"x-lean-away-dumbbell-lateral-raise","x-leaning-cable-lateral-raise":"x-lean-away-cable-lateral-raise","x-leg-curl":"x-lying-leg-curl","x-leg-lift":"x-lying-straight-leg-raise","x-leverage-chest-press":"x-chest-press-machine","x-leverage-deadlift":"x-machine-deadlift","x-leverage-iso-row":"x-seated-row-machine-row","x-leverage-shrug":"x-machine-shrug","x-linear-depth-jump":"x-depth-jump","x-long-step-bodyweight-walking-lunge":"x-bodyweight-walking-lunge","x-low-bar-good-morning":"x-good-morning","x-low-cable-crossover":"x-low-cable-fly","x-low-cable-row":"x-standing-cable-row","x-low-cable-triceps-extension":"x-cable-triceps-extension","x-low-hang-clean":"x-hang-clean","x-low-hang-clean-pull":"x-hang-clean-pull","x-low-hang-muscle-clean":"x-hang-muscle-clean","x-low-hang-power-clean":"x-hang-power-clean","x-low-hang-snatch":"x-hang-snatch","x-low-hang-snatch-pull":"x-hang-snatch-pull","x-low-hang-squat-clean":"x-hang-clean","x-low-incline-barbell-bench-press":"x-incline-barbell-bench-press","x-low-incline-close-grip-bench-press":"x-incline-close-grip-bench-press","x-low-incline-double-dumbbell-pullover":"x-incline-bench-dumbbell-pullover","x-low-incline-dumbbell-bench-press":"x-incline-dumbbell-bench-press","x-low-incline-dumbbell-chest-fly":"x-incline-dumbbell-fly","x-low-incline-dumbbell-curl":"x-incline-dumbbell-curl","x-low-incline-dumbbell-hammer-curl":"x-incline-hammer-curl","x-low-incline-dumbbell-press":"x-incline-dumbbell-bench-press","x-low-incline-dumbbell-pullover":"x-incline-bench-dumbbell-pullover","x-low-incline-single-arm-dumbbell-curl":"x-incline-single-arm-dumbbell-curl","x-low-incline-single-arm-dumbbell-hammer-curl":"x-incline-single-arm-dumbbell-hammer-curl","x-low-plank":"x-plank","x-low-windmill":"x-standing-windmill","x-lunge-from-a-riser":"x-deficit-forward-lunge","x-lunge-stance-snatch":"snatch","x-lying-alternating-cable-chest-press":"x-lying-cable-chest-press","x-lying-cable-fly":"x-flat-bench-cable-fly","x-lying-close-grip-barbell-triceps-extension-behind-the-head":"x-barbell-skull-crusher","x-lying-close-grip-barbell-triceps-press-to-chin":"x-barbell-skull-crusher","x-lying-dumbbell-triceps-extension":"x-dumbbell-skull-crusher","x-lying-ez-bar-skull-crusher":"x-ez-bar-skull-crusher","x-lying-prone-quadriceps-stretch":"x-quad-stretch-in-prone","x-lying-rear-delt-raise":"x-incline-bench-rear-delt-fly","x-lying-rope-cable-curl":"x-lying-cable-curl","x-lying-single-leg-curl":"x-single-leg-prone-leg-curl-machine","x-lying-top-down-cable-chest-press":"x-lying-cable-chest-press","x-lying-triceps-press":"x-barbell-skull-crusher","x-machine-bench-press":"x-chest-press-machine","x-machine-crunch":"x-ab-crunch-machine","x-machine-fly":"x-chest-fly-machine","x-machine-seated-press":"x-machine-shoulder-military-press","x-medicine-ball-hang-clean":"x-medicine-ball-clean","x-middle-back-shrug":"x-dumbbell-bent-shrug","x-middle-back-stretch":"x-upper-back-stretch","x-military-press":"x-barbell-overhead-press","x-mixed-rack-suitcase-dumbbell-squat":"x-mixed-rack-dumbbell-squat","x-mixed-grip-barbell-bent-over-row":"x-bent-over-barbell-row","x-mixed-grip-barbell-curl":"x-barbell-curl","x-mixed-grip-body-row":"x-inverted-row","x-mixed-grip-kettlebell-press":"x-kettlebell-press","x-mixed-grip-kettlebell-seated-press":"x-kettlebell-seated-press","x-mixed-grip-passive-hang":"x-dead-hang","x-mixed-grip-pendlay-row":"x-pendlay-row","x-mixed-grip-pull-up":"x-pull-up","x-mixed-grip-snatch-deadlift":"x-snatch-deadlift","x-multi-grip-pendlay-row":"x-pendlay-row","x-multi-grip-strict-press":"x-barbell-overhead-press","x-narrow-push-up":"x-close-grip-push-up","x-narrow-stance-air-squat":"x-air-squat","x-narrow-stance-back-squat":"x-back-squat","x-narrow-stance-band-hip-thrust":"x-band-barbell-hip-thrust","x-narrow-stance-cable-goblet-squat":"x-cable-goblet-squat","x-narrow-stance-dumbbell-romanian-deadlift":"x-dumbbell-romanian-deadlift","x-narrow-stance-front-squat":"x-front-squat","x-narrow-stance-goblet-squat":"goblet-squat","x-narrow-stance-hack-squat":"x-hack-squat","x-narrow-stance-kettlebell-rotational-deadlift":"x-crush-grip-kettlebell-rotational-deadlift","x-narrow-stance-leg-press":"x-leg-press","x-narrow-stance-squat":"x-back-squat","x-narrow-stance-windmill":"x-standing-windmill","x-narrow-grip-bench-press":"x-close-grip-bench-press","x-narrow-grip-dumbbell-bench-press":"x-dumbbell-bench-press-with-neutral-grip","x-narrow-grip-dumbbell-bent-over-row":"x-dumbbell-row","x-narrow-grip-dumbbell-incline-bench-press":"x-incline-dumbbell-neutral-grip-bench-press","x-narrow-grip-pronated-lat-pulldown":"x-close-grip-front-lat-pulldown","x-narrow-grip-pronated-strict-pull-up":"x-narrow-grip-strict-pull-up","x-narrow-grip-pulldown":"x-close-grip-front-lat-pulldown","x-narrow-grip-push-up":"x-close-grip-push-up","x-narrow-grip-supinated-strict-pull-up":"x-close-grip-chin-up","x-neutral-grip-alternating-dumbbell-preacher-curl":"x-neutral-grip-dumbbell-preacher-curl","x-neutral-grip-alternating-high-row-machine":"x-neutral-grip-high-row-machine","x-neutral-grip-alternating-shoulder-press-machine":"x-neutral-grip-shoulder-press-machine","x-neutral-grip-bottom-up-high-row-machine":"x-neutral-grip-high-row-machine","x-neutral-grip-cable-triceps-pushdown":"x-triceps-pushdown-rope-attachment","x-neutral-grip-lat-pulldown-to-chest":"x-neutral-grip-lat-pulldown","x-no-feet-full-snatch":"x-snatch","x-no-feet-power-snatch":"x-power-snatch","x-no-push-up-burpee-box-jump":"x-burpee-box-jump","x-no-push-up-burpee-box-step-up":"x-burpee-box-step-up","x-no-push-up-burpee-with-no-overhead-clap":"x-no-push-up-burpee","x-no-push-up-devils-press":"x-devils-press","x-no-push-up-kettlebell-burpee":"x-kettlebell-burpee","x-nordic-leg-curl":"x-nordic-curl","x-oblique-crunch-on-the-floor":"x-oblique-crunch","x-offset-goblet-squat":"x-offset-kettlebell-goblet-squat","x-offset-single-leg-romanian-deadlift":"x-single-leg-romanian-deadlift","x-olympic-squat":"x-high-bar-back-squat","x-on-your-side-quad-stretch":"x-quad-stretch-in-sidelying","x-overhead-cable-curl":"x-high-cable-curl","x-overhead-contralateral-carry":"x-single-arm-dumbbell-overhead-carry","x-overhead-lat-stretch":"x-lat-overhead-stretch","x-overhead-lunge":"x-barbell-overhead-lunge","x-overhead-poor-mans-leg-extension":"x-poor-mans-leg-extension","x-overhead-slam":"x-medicine-ball-slam","x-overhead-triceps-stretch":"x-triceps-stretch","x-overhead-walking-lunge":"x-barbell-overhead-walking-lunge","x-pallof-press-in-split":"pallof-press","x-pallof-press-iso":"pallof-press","x-palm-in-dumbbell-bench-press":"x-dumbbell-bench-press-with-neutral-grip","x-palms-down-dumbbell-wrist-curl-over-a-bench":"x-dumbbell-wrist-extension","x-palms-down-wrist-curl-over-a-bench":"x-barbell-wrist-extension","x-palms-up-barbell-wrist-curl-over-a-bench":"x-barbell-wrist-curl","x-palms-up-dumbbell-wrist-curl-over-a-bench":"x-dumbbell-wrist-curl","x-parallel-back-squat":"x-back-squat","x-parallel-front-squat":"x-front-squat","x-parallel-grip-pull-up":"x-neutral-grip-pull-up","x-parallel-pulldown":"x-neutral-grip-lat-pulldown","x-parallette-freestanding-handstand-hold":"x-parallette-handstand-hold","x-partial-range-leg-extension-machine":"x-leg-extension","x-pause-at-knee-power-clean":"x-power-clean","x-pause-at-knee-snatch":"x-snatch","x-pause-at-knee-snatch-pull":"x-snatch-pull","x-pause-back-squat":"x-back-squat","x-pause-back-squat-jump":"x-back-squat-jump","x-pause-box-jump":"x-box-jump","x-pause-clean-grip-deadlift":"x-clean-deadlift","x-pause-front-squat":"x-front-squat","x-pause-jack-knife":"x-v-up","x-pause-jerk-dip":"x-jerk-dip","x-pause-jerk-dip-squat":"x-jerk-dip-squat","x-pause-jump-lunge":"x-alternating-split-squat-jump","x-pause-kettlebell-sumo-jump-squat":"x-kettlebell-sumo-jump-squat","x-pause-parallel-back-squat":"x-back-squat","x-pause-parallel-front-squat":"x-front-squat","x-pause-power-jerk":"x-push-jerk","x-pause-push-press":"x-push-press","x-pause-push-up":"push-up","x-pause-quarter-back-squat":"x-quarter-back-squat","x-pause-quarter-back-squat-jump":"x-quarter-back-squat-jump","x-pause-quarter-front-squat":"x-quarter-front-squat","x-pause-rotating-jack-knife":"x-rotating-jack-knife","x-pause-snatch-grip-deadlift":"x-snatch-deadlift","x-pause-split-jerk":"x-split-jerk","x-pause-squat-box-jump":"x-squat-box-jump","x-pause-squat-vertical-jump":"x-jump-squat","x-pause-vertical-jump":"x-vertical-jump","x-paused-back-squat":"x-back-squat","x-paused-bodyweight-squat":"x-air-squat","x-paused-bulgarian-split-squat":"x-bulgarian-split-squat","x-paused-clean":"x-clean","x-paused-front-squat":"x-front-squat","x-paused-goblet-squat":"goblet-squat","x-paused-lateral-squat":"x-lateral-squat","x-paused-snatch":"x-snatch","x-paused-split-squat":"x-split-squat","x-pec-deck-fly":"x-chest-fly-machine","x-pec-fly":"x-dumbbell-fly","x-pigeon-pose":"x-pigeon-stretch","x-pinch-plate-carry":"x-pinch-grip-carry","x-pistol":"x-pistol-squat","x-pistol-squat-off-a-box":"x-pistol-squat-to-a-box","x-plank-hold":"x-plank","x-plank-lateral-crawl":"x-quadruped-lateral-crawl","x-plank-off-knees":"x-plank-on-knees","x-plank-off-toes":"x-plank","x-plank-pull-through":"x-plank-object-pull-through","x-plank-tap":"x-plank-shoulder-taps","x-plate-twist":"x-weight-plate-russian-twist","x-plie-dumbbell-squat":"x-dumbbell-sumo-squat","x-plyometric-push-up":"x-plyo-push-up","x-poliquin-step-up":"x-petersen-step-up","x-power-clean-and-push-jerk":"x-power-clean-jerk","x-power-clean-and-split-jerk":"x-power-clean-jerk","x-power-clean-with-no-jump":"x-power-clean","x-power-jerk":"x-push-jerk","x-power-jerk-behind-the-neck":"x-behind-the-neck-push-jerk","x-power-snatch-with-no-jump":"x-power-snatch","x-power-swing":"swing","x-preacher-hammer-dumbbell-curl":"x-neutral-grip-dumbbell-preacher-curl","x-press-a-heavy-kettlebell":"x-kettlebell-press","x-prisoner-kang-squat":"x-kang-squat","x-pronated-alternating-high-row-machine":"x-pronated-high-row-machine","x-pronated-band-pull-apart":"x-band-pull-apart","x-pronated-band-pulldown":"x-band-pulldown","x-pronated-bench-press":"x-barbell-bench-press","x-pronated-body-row-isometric":"x-pronated-body-row-hold","x-pronated-bottom-up-high-row-machine":"x-pronated-high-row-machine","x-pronated-close-grip-pulldown":"x-close-grip-front-lat-pulldown","x-pronated-grip-body-row":"x-inverted-row","x-pronated-medium-grip-pulldown":"lat-pulldown","x-pronated-pull-up-negative-bodyweight":"x-negative-pull-up","x-pronated-ring-row-hold":"x-ring-row-hold","x-pronated-strict-pull-up":"x-pull-up","x-prone-incline-dumbbell-face-pull":"x-incline-dumbbell-face-pull","x-prone-leg-curl-machine":"x-lying-leg-curl","x-prone-snow-angels":"x-snow-angel","x-pulsing-dumbbell-romanian-deadlift":"x-dumbbell-romanian-deadlift","x-puppy-dog-stretch":"x-puppy-dog","x-push-up-close-triceps-position":"x-close-grip-push-up","x-push-up-from-the-knees":"x-knee-push-up","x-push-up-wide":"x-wide-grip-push-up","x-push-up-with-feet-elevated":"x-decline-push-up","x-push-up-with-hands-on-dumbbell":"x-dumbbell-push-up","x-ql-side-bend":"x-dumbbell-side-bend","x-quadruped-crawl":"x-bear-crawl","x-quadruped-crawl-forward":"x-bear-crawl","x-quadruped-plank":"x-quadruped-hold","x-quadruped-plank-hold":"x-quadruped-hold","x-reverse-barbell-preacher-curl":"x-reverse-preacher-curl","x-reverse-ez-bar-curl":"x-reverse-ez-curl","x-reverse-fly":"x-rear-delt-fly","x-reverse-kettlebell-half-snatch":"x-kettlebell-half-snatch","x-reverse-lunge-to-step-up":"x-reverse-lunge-step-up","x-reverse-quadruped-crawl":"x-reverse-bear-crawl","x-reverse-grip-bent-row":"x-supinated-bent-over-barbell-row","x-reverse-grip-low-cable-row":"x-supinated-standing-cable-row","x-rnt-band-barbell-romanian-deadlift":"x-band-romanian-deadlift","x-rnt-band-overhead-squat":"x-band-overhead-squat","x-rnt-bulgarian-split-squat":"x-bulgarian-split-squat","x-rnt-chainsaw-row":"x-chainsaw-row","x-rnt-conventional-deadlift":"x-deadlift","x-rnt-overhead-squat":"x-overhead-squat","x-rnt-pendlay-row":"x-pendlay-row","x-rnt-single-arm-elbowing-row":"x-single-arm-elbowing-row","x-rnt-single-leg-dumbbell-romanian-deadlift":"x-dumbbell-single-leg-romanian-deadlift","x-rnt-split-squat":"x-split-squat","x-rnt-step-up":"x-step-up","x-rocking-standing-calf-raise":"x-standing-barbell-calf-raise","x-rolling-skull-crusher":"x-barbell-skull-crusher","x-roman-chair-back-extension":"x-back-extension","x-romanian-deadlift-from-deficit":"x-deficit-romanian-deadlift","x-rope-climb-seated-start":"x-rope-climb","x-rope-l-pull-up":"x-l-sit-rope-pull-up","x-rope-low-cable-row":"x-standing-rope-cable-row","x-rope-straight-arm-pulldown":"x-straight-arm-pulldown","x-rower-leg-curl-on-bench":"x-rower-leg-curl","x-safety-bar-squat-to-box":"x-safety-bar-box-squat","x-sandbag-bearhug-carry":"x-sandbag-bear-hug-carry","x-sandbag-bearhug-squat":"x-sandbag-bear-hug-squat","x-scap-pull-up":"x-scapular-pull-up","x-scap-push-up":"x-scapular-push-up","x-seated-alternating-arnold-dumbbell-press":"x-seated-arnold-dumbbell-press","x-seated-alternating-dumbbell-curl":"x-seated-dumbbell-curl","x-seated-alternating-dumbbell-press":"x-seated-dumbbell-press","x-seated-alternating-neutral-grip-dumbbell-press":"x-seated-top-down-neutral-grip-dumbbell-press","x-seated-alternating-overhead-cable-press":"x-seated-cable-shoulder-press","x-seated-alternating-supinated-grip-dumbbell-press":"x-seated-supinated-grip-dumbbell-press","x-seated-alternating-top-down-arnold-dumbbell-press":"x-seated-arnold-dumbbell-press","x-seated-barbell-military-press":"x-seated-barbell-press","x-seated-bent-over-rear-delt-raise":"x-seated-dumbbell-rear-delt-fly","x-seated-bent-over-single-arm-dumbbell-triceps-extension":"x-single-arm-dumbbell-triceps-kickback","x-seated-bent-over-two-arm-dumbbell-triceps-extension":"x-dumbbell-triceps-kickback","x-seated-cable-chest-fly":"x-seated-cable-fly","x-seated-cable-overhead-press-with-bar":"x-seated-cable-shoulder-press","x-seated-cable-rope-face-pull":"x-seated-cable-face-pull","x-seated-dumbbell-1-5-rep-overhead-press":"x-seated-dumbbell-press","x-seated-dumbbell-curl-with-a-twist":"x-seated-dumbbell-curl","x-seated-dumbbell-curl-with-iso":"x-seated-dumbbell-curl","x-seated-dumbbell-inner-biceps-curl":"x-seated-dumbbell-curl","x-seated-dumbbell-lateral-shoulder-raise":"x-seated-dumbbell-lateral-raise","x-seated-dumbbell-palms-down-wrist-curl":"x-dumbbell-wrist-extension","x-seated-dumbbell-palms-up-wrist-curl":"x-dumbbell-wrist-curl","x-seated-dumbbell-shoulder-press":"x-seated-dumbbell-press","x-seated-floor-hamstring-stretch":"x-seated-hamstring-stretch","x-seated-lat-pulldown":"lat-pulldown","x-seated-low-cable-row":"cable-row","x-seated-overhead-press":"x-seated-barbell-press","x-seated-palm-up-barbell-wrist-curl":"x-barbell-wrist-curl","x-seated-palms-down-barbell-wrist-curl":"x-barbell-wrist-extension","x-seated-preacher-kettlebell-curl":"x-kettlebell-preacher-curl","x-seated-press":"x-seated-barbell-press","x-seated-rear-delt-raise":"x-seated-dumbbell-rear-delt-fly","x-seated-side-lateral-raise":"x-seated-dumbbell-lateral-raise","x-seated-single-arm-cable-lat-pulldown":"x-single-arm-lat-pulldown","x-seated-single-arm-dumbbell-curl-with-a-twist":"x-seated-single-arm-dumbbell-biceps-curl","x-seated-single-arm-neutral-grip-dumbbell-front-raise":"x-seated-single-arm-dumbbell-front-raise","x-seated-sled-row":"x-sled-row","x-seated-smith-machine-press":"x-smith-machine-seated-overhead-press","x-seated-straddle-stretch":"x-the-straddle-stretch","x-seated-straight-bar-cable-row":"cable-row","x-seated-supinated-straight-bar-cable-row":"x-supinated-seated-cable-row","x-seated-top-down-arnold-dumbbell-press":"x-seated-arnold-dumbbell-press","x-seated-top-down-cable-overhead-press":"x-seated-cable-shoulder-press","x-seated-top-down-dumbbell-curl":"x-seated-dumbbell-curl","x-seated-top-down-dumbbell-press":"x-seated-dumbbell-press","x-seated-top-down-supinated-grip-dumbbell-press":"x-seated-supinated-grip-dumbbell-press","x-seated-triceps-press":"x-dumbbell-seated-overhead-triceps-extension","x-see-saw-press-alternating-side-press":"x-dumbbell-shoulder-press","x-seesaw-dumbbell-bench-press":"x-dumbbell-bench-press","x-seesaw-kettlebell-bench-press":"x-kettlebell-bench-press","x-segment-back-squat":"x-back-squat","x-segment-clean":"x-clean","x-segment-front-squat":"x-front-squat","x-segment-muscle-clean":"x-muscle-clean","x-segment-power-clean":"x-power-clean","x-segment-power-snatch":"x-power-snatch","x-segment-snatch":"x-snatch","x-segment-snatch-high-pull":"x-snatch-high-pull","x-segment-squat-snatch":"x-snatch","x-segmented-cat-cow":"x-cat-cow","x-segmented-clean-pull":"x-clean-pull","x-segmented-snatch-deadlift":"x-snatch-deadlift","x-segmented-snatch-pull":"x-snatch-pull","x-segmented-snatch-pull-2-deficit":"x-deficit-snatch-pull","x-short-lunge":"x-lunge","x-short-range-band-biceps-curl":"x-band-biceps-curl","x-short-range-cable-biceps-curl":"cable-curl","x-short-reverse-lunge":"x-reverse-lunge","x-short-split-squat":"x-split-squat","x-shoulder-and-feet-elevated-dumbbell-hip-thrust":"x-feet-elevated-dumbbell-hip-thrust","x-shoulder-and-feet-elevated-hip-thrust":"x-feet-elevated-hip-thrust","x-shoulder-lateral-raise":"x-dumbbell-lateral-raise","x-shoulder-taps":"x-plank-shoulder-taps","x-shoulders-elevated-barbell-hip-thrust":"x-barbell-hip-thrust","x-shoulders-elevated-dumbbell-hip-thrust":"x-dumbbell-hip-thrust","x-shoulders-elevated-hip-thrust":"x-hip-thrust","x-shoulders-elevated-single-leg-barbell-hip-thrust":"x-single-leg-barbell-hip-thrust","x-shoulders-elevated-single-leg-dumbbell-hip-thrust":"x-single-leg-dumbbell-hip-thrust","x-shoulders-elevated-single-leg-glute-bridge":"x-single-leg-hip-thrust","x-shoulders-elevated-single-leg-hip-thrust":"x-single-leg-hip-thrust","x-side-bend":"x-dumbbell-side-bend","x-side-lateral-raise":"x-dumbbell-lateral-raise","x-side-laterals-to-front-raise":"x-dumbbell-lateral-to-front-raise","x-side-lying-powell-raise":"x-powell-raise","x-side-plank-off-hands":"x-side-plank","x-side-lying-knee-abduction":"x-clamshell","x-sidelying-thoracic-rotation-with-reach":"x-sidelying-90-90-thoracic-rotation","x-single-dumbbell-overhead-triceps-extension":"x-dumbbell-overhead-triceps-extension","x-single-dumbbell-raise":"x-dumbbell-front-raise","x-single-dumbbell-seated-overhead-triceps-extension":"x-dumbbell-seated-overhead-triceps-extension","x-single-dumbbell-skull-crusher":"x-dumbbell-skull-crusher","x-single-dumbbell-sumo-romanian-deadlift":"x-dumbbell-sumo-romanian-deadlift","x-single-kettlebell-bottoms-up-squat":"x-bottoms-up-goblet-squat","x-single-arm-back-supported-dumbbell-press":"x-seated-single-arm-dumbbell-press","x-single-arm-bent-lateral-raise":"x-single-arm-dumbbell-rear-delt-fly","x-single-arm-bent-over-cable-reverse-fly":"x-single-arm-cable-reverse-fly","x-single-arm-bent-over-dumbbell-row":"x-single-arm-dumbbell-row","x-single-arm-cable-rear-delt-fly":"x-single-arm-cable-reverse-fly","x-single-arm-chest-supported-seated-cable-row":"x-single-arm-seated-cable-row","x-single-arm-dumbbell-bent-over-elbowing-row":"x-single-arm-elbowing-row","x-single-arm-dumbbell-bent-over-reverse-fly":"x-single-arm-dumbbell-rear-delt-fly","x-single-arm-dumbbell-biceps-curl-eccentric":"x-single-arm-dumbbell-curl","x-single-arm-dumbbell-curl-with-a-twist":"x-single-arm-dumbbell-curl","x-single-arm-dumbbell-fly-with-twist":"x-single-arm-dumbbell-fly","x-single-arm-dumbbell-neutral-grip-fly":"x-single-arm-dumbbell-fly","x-single-arm-dumbbell-prone-row":"x-single-arm-chest-supported-dumbbell-row","x-single-arm-dumbbell-rack-cossack-squat":"x-single-arm-front-rack-cossack-squat","x-single-arm-dumbbell-rack-curtsy-squat":"x-single-arm-front-rack-curtsy-squat","x-single-arm-dumbbell-suitcase-curtsy-squat":"x-single-arm-dumbbell-curtsy-squat","x-single-arm-dumbbell-suitcase-forward-lunge":"x-dumbbell-single-arm-lunge","x-single-arm-dumbbell-suitcase-reverse-lunge":"x-dumbbell-single-arm-reverse-lunge","x-single-arm-elbow-plank":"x-single-arm-forearm-plank","x-single-arm-extended-plank":"x-single-arm-plank","x-single-arm-extended-reverse-plank-bridge":"x-single-arm-reverse-plank-bridge","x-single-arm-farmers-carry":"x-suitcase-carry","x-single-arm-flat-bench-dumbbell-fly":"x-single-arm-dumbbell-fly","x-single-arm-front-rack-dumbbell-squat":"x-single-arm-dumbbell-front-squat","x-single-arm-front-rack-kettlebell-1-25-rep-squat":"x-single-arm-kettlebell-rack-squat","x-single-arm-front-rack-kettlebell-elevator-squat":"x-single-arm-kettlebell-rack-squat","x-single-arm-front-rack-kettlebell-squat":"x-single-arm-kettlebell-rack-squat","x-single-arm-half-kneeling-band-row":"x-single-arm-band-row","x-single-arm-half-kneeling-row":"x-single-arm-cable-row","x-single-arm-high-incline-dumbbell-hammer-curl":"x-incline-single-arm-dumbbell-hammer-curl","x-single-arm-high-pulley-cable-side-bends":"x-cable-side-bend","x-single-arm-kettlebell-bench-row":"x-single-arm-kettlebell-row","x-single-arm-kettlebell-bent-over-row":"x-single-arm-kettlebell-row","x-single-arm-kettlebell-front-rack-carry":"x-single-arm-kettlebell-rack-carry","x-single-arm-kettlebell-front-rack-wall-sit":"x-single-arm-kettlebell-rack-wall-sit","x-single-arm-kettlebell-hike-clean":"clean","x-single-arm-kettlebell-overhead-press":"one-arm-press","x-single-arm-kettlebell-rack-cossack-lunge":"x-single-arm-kettlebell-rack-cossack-squat","x-single-arm-kettlebell-rack-forward-lunge":"x-kettlebell-single-arm-front-rack-lunge","x-single-arm-kettlebell-rotational-romanian-deadlift":"x-single-arm-cross-body-kettlebell-romanian-deadlift","x-single-arm-kettlebell-snatch-high-pull":"x-single-arm-kettlebell-high-pull","x-single-arm-kettlebell-suitcase-reverse-lunge":"x-kettlebell-single-arm-reverse-lunge","x-single-arm-neutral-grip-dumbbell-front-raise":"x-single-arm-dumbbell-front-raise","x-single-arm-open-palm-kettlebell-clean":"clean","x-single-arm-palm-in-dumbbell-bench-press":"x-single-arm-dumbbell-bench-press","x-single-arm-pronated-dumbbell-triceps-extension":"x-single-arm-dumbbell-overhead-triceps-extension","x-single-arm-pronated-kettlebell-prone-row":"x-single-arm-kettlebell-prone-row","x-single-arm-rnt-dumbbell-row":"x-single-arm-dumbbell-row","x-single-arm-row-to-hip":"x-single-arm-dumbbell-row","x-single-arm-russian-kettlebell-swing":"one-arm-swing","x-single-arm-seated-dumbbell-overhead-press":"x-seated-single-arm-dumbbell-press","x-single-arm-seated-low-cable-row":"x-single-arm-seated-cable-row","x-single-arm-seated-row":"x-single-arm-seated-cable-row","x-single-arm-split-stance-cable-press":"x-single-arm-cable-chest-press","x-single-arm-split-stance-dumbbell-thruster":"x-single-arm-dumbbell-thruster","x-single-arm-split-stance-kettlebell-row":"x-single-arm-kettlebell-row","x-single-arm-split-stance-kettlebell-thruster":"x-single-arm-kettlebell-thruster","x-single-arm-split-stance-row":"x-single-arm-dumbbell-row","x-single-arm-standing-cable-row":"x-single-arm-cable-row","x-single-arm-standing-dumbbell-lateral-raise":"x-single-arm-dumbbell-lateral-raise","x-single-arm-standing-low-cable-row":"x-single-arm-cable-row","x-single-arm-standing-row":"x-single-arm-cable-row","x-single-arm-supinated-cable-straight-arm-pulldown":"x-single-arm-cable-straight-arm-pulldown","x-single-arm-supinated-dumbbell-triceps-extension":"x-single-arm-dumbbell-overhead-triceps-extension","x-single-arm-supinated-kettlebell-prone-row":"x-single-arm-kettlebell-prone-row","x-single-arm-supported-dumbbell-row":"x-single-arm-dumbbell-row","x-single-arm-tripod-dumbbell-reverse-fly":"x-single-arm-dumbbell-rear-delt-fly","x-single-arm-wall-assisted-single-leg-romanian-deadlift":"x-dumbbell-single-leg-single-arm-romanian-deadlift","x-single-leg-1-25-rep-prone-leg-curl":"x-single-leg-prone-leg-curl-machine","x-single-leg-bench-supported-glute-bridge":"x-single-leg-hip-thrust","x-single-leg-dumbbell-romanian-deadlift-passbacks":"x-dumbbell-single-leg-romanian-deadlift","x-single-leg-dumbbell-romanian-deadlift-with-hand-switch":"x-dumbbell-single-leg-romanian-deadlift","x-single-leg-eccentric-leg-curl-on-roller":"x-roller-single-leg-leg-curl","x-single-leg-eccentric-leg-extension-machine":"x-single-leg-extension","x-single-leg-eccentric-prone-leg-curl-machine":"x-single-leg-prone-leg-curl-machine","x-single-leg-eccentric-seated-leg-curl-machine":"x-single-leg-seated-leg-curl-machine","x-single-leg-eccentric-trap-bar-squat":"x-single-leg-trap-bar-squat","x-single-leg-glute-bridge-isometric":"x-single-leg-glute-bridge-hold","x-single-leg-hip-bridge":"x-single-leg-glute-bridge","x-single-leg-hip-bridge-hold":"x-single-leg-glute-bridge-hold","x-single-leg-hip-lift-hold":"x-single-leg-glute-bridge-hold","x-single-leg-hip-thrust-isometric":"x-single-leg-hip-thrust-hold","x-single-leg-jack-knife":"x-single-leg-v-up","x-single-leg-leg-curl":"x-single-leg-prone-leg-curl-machine","x-single-leg-leg-extension":"x-single-leg-extension","x-single-leg-single-kettlebell-deadlift":"single-leg-rdl","x-single-leg-standing-calf-raise":"x-single-leg-bodyweight-calf-raise","x-skull-crusher":"x-barbell-skull-crusher","x-slam-ball":"x-medicine-ball-slam","x-sled-drag-harness":"x-sled-drag","x-slow-ankle-circle":"x-ankle-circle","x-slow-bodyweight-squat":"x-air-squat","x-slow-clean-pull":"x-clean-pull","x-slow-mountain-climber":"x-mountain-climber","x-slow-negative-pull-up":"x-negative-pull-up","x-slow-pull-muscle-snatch":"x-muscle-snatch","x-slow-shoulder-circle":"x-shoulder-circle","x-slow-snatch-pull":"x-snatch-pull","x-slow-motion-clean":"x-clean","x-slow-motion-jerk":"x-split-jerk","x-slow-motion-snatch":"x-snatch","x-slow-pull-clean":"x-clean","x-slow-pull-clean-with-no-jump":"x-clean","x-slow-pull-power-clean":"x-power-clean","x-slow-pull-power-snatch":"x-power-snatch","x-slow-pull-snatch":"x-snatch","x-slow-pull-snatch-with-no-jump":"x-snatch","x-smith-machine-back-squat":"x-smith-machine-squat","x-smith-machine-incline-press":"x-smith-machine-incline-bench-press","x-smith-machine-narrow-stance-back-squat":"x-smith-machine-squat","x-smith-machine-narrow-grip-bench-press":"x-smith-machine-close-grip-bench-press","x-snatch-deadlift-from-blocks":"x-block-snatch-deadlift","x-snatch-deadlift-from-risers":"x-deficit-snatch-deadlift","x-snatch-deadlift-on-riser":"x-deficit-snatch-deadlift","x-snatch-from-blocks":"x-block-snatch","x-snatch-grip-behind-the-neck-press":"x-snatch-press","x-snatch-long-pull":"x-snatch-pull","x-snatch-power-jerk":"x-behind-the-neck-snatch-grip-push-jerk","x-snatch-pull-on-riser":"x-deficit-snatch-pull","x-snatch-pull-to-hip":"x-snatch-pull","x-snatch-pull-to-hold":"x-snatch-pull","x-snatch-push-jerk":"x-behind-the-neck-snatch-grip-push-jerk","x-snatch-segment-deadlift":"x-snatch-deadlift","x-snatch-segment-deadlift-on-riser":"x-deficit-snatch-deadlift","x-snatch-segment-pull":"x-snatch-pull","x-snatch-segment-pull-on-riser":"x-deficit-snatch-pull","x-snatch-short-pull":"x-snatch-pull","x-snatch-speed-pull":"x-snatch-pull","x-snatch-stage-pull":"x-snatch-pull","x-snatch-stick-high-pull":"x-snatch-high-pull","x-snatch-with-no-contact":"x-snatch","x-snatch-with-no-jump":"x-snatch","x-snatch-with-no-jump-no-contact":"x-snatch","x-snatch-with-no-jump-on-riser":"x-snatch-on-riser","x-snatch-grip-straight-leg-deadlift":"x-snatch-grip-stiff-leg-deadlift","x-soft-backed-romanian-deadlift":"x-romanian-deadlift","x-soft-backed-staggered-dumbbell-romanian-deadlift":"x-staggered-stance-dumbbell-romanian-deadlift","x-speed-band-overhead-triceps":"x-band-overhead-triceps-extension","x-speed-box-squat":"x-box-squat","x-speed-squat":"x-back-squat","x-split-stance-cable-pallof-press":"pallof-press","x-split-stance-deadlift":"x-staggered-stance-deadlift","x-split-stance-double-kettlebell-row":"x-split-stance-kettlebell-row","x-split-stance-good-morning":"x-staggered-good-morning","x-split-stance-kettlebell-snatch":"snatch","x-split-stance-kettlebell-windmill":"x-kettlebell-windmill","x-split-stance-russian-kettlebell-swing":"x-staggered-stance-russian-kettlebell-swing","x-split-stance-single-arm-cable-row":"x-single-arm-cable-row","x-squat-clean":"x-clean","x-squat-vertical-jump":"x-jump-squat","x-stability-ball-forearm-plank":"x-stability-ball-plank","x-stability-ball-shoulder-bridge":"x-physioball-hip-bridge","x-stage-clean":"x-clean","x-stage-power-clean":"x-power-clean","x-stage-power-snatch":"x-power-snatch","x-stage-snatch":"x-snatch","x-staggered-stance-good-morning":"x-staggered-good-morning","x-staggered-stance-kettlebell-deadlift":"x-kettlebell-kickstand-deadlift","x-standing-alternating-dumbbell-press":"x-dumbbell-shoulder-press","x-standing-arnold-dumbbell-press":"x-arnold-press","x-standing-band-chop":"x-band-chop","x-standing-band-row":"x-band-row","x-standing-barbell-shoulder-press":"x-barbell-overhead-press","x-standing-bent-over-single-arm-dumbbell-triceps-extension":"x-single-arm-dumbbell-triceps-kickback","x-standing-bent-over-two-arm-dumbbell-triceps-extension":"x-dumbbell-triceps-kickback","x-standing-box-jump":"x-box-jump","x-standing-bradford-press":"x-bradford-press","x-standing-cable-chest-fly":"x-cable-fly","x-standing-cable-chest-press":"cable-chest-press","x-standing-cable-external-rotation":"x-external-rotation-with-cable","x-standing-cable-or-band-row":"x-standing-cable-row","x-standing-cable-straight-arm-pulldown":"x-straight-arm-pulldown","x-standing-chop":"x-standing-cable-wood-chop","x-standing-concentration-curl":"x-concentration-curl","x-standing-dumbbell-calf-raise":"x-calf-raise-on-a-dumbbell","x-standing-dumbbell-press":"x-dumbbell-shoulder-press","x-standing-dumbbell-shoulder-press":"x-dumbbell-shoulder-press","x-standing-dumbbell-straight-arm-front-delt-raise-above-head":"x-dumbbell-full-raise","x-standing-dumbbell-triceps-extension":"x-dumbbell-overhead-triceps-extension","x-standing-dumbbell-upright-row":"x-dumbbell-upright-row","x-standing-ez-bar-skull-crusher":"x-ez-bar-overhead-triceps-extension","x-standing-gastrocnemius-calf-stretch":"x-standing-calf-stretch","x-standing-inner-biceps-curl":"x-dumbbell-curl","x-standing-jumping-jacks":"x-jumping-jacks","x-standing-lift":"x-standing-cable-lift","x-standing-low-cable-row":"x-standing-cable-row","x-standing-low-pulley-deltoid-raise":"x-cable-lateral-raise","x-standing-low-pulley-single-arm-triceps-extension":"x-cable-single-arm-triceps-extension","x-standing-neutral-grip-dumbbell-press":"x-neutral-grip-dumbbell-overhead-press","x-standing-overhead-barbell-triceps-extension":"x-barbell-overhead-triceps-extension","x-standing-palm-in-single-arm-dumbbell-press":"x-single-arm-neutral-grip-dumbbell-press","x-standing-palms-in-dumbbell-press":"x-neutral-grip-dumbbell-overhead-press","x-standing-palms-up-barbell-behind-the-back-wrist-curl":"x-behind-the-back-wrist-curl","x-standing-plate-twist":"x-weight-plate-russian-twist","x-standing-reverse-hyper":"x-reverse-hyper","x-standing-rope-crunch":"x-rope-crunch","x-standing-rotation":"x-cable-oblique-rotation","x-standing-shoulder-cars":"x-shoulder-cars","x-standing-single-arm-dumbbell-curl-over-incline-bench":"x-single-arm-dumbbell-curl","x-standing-sled-drag-face-pull":"x-sled-drag-face-pull","x-standing-wall-dumbbell-biceps-curl":"x-dumbbell-curl","x-step-mill":"x-stairmaster","x-step-through-reverse-lunge":"x-reverse-lunge","x-stiff-leg-barbell-deadlift":"x-straight-leg-deadlift","x-stiff-leg-kettlebell-sumo-romanian-deadlift":"x-sumo-kettlebell-romanian-deadlift","x-straddle-stance-dumbbell-windmill":"x-dumbbell-windmill","x-straddle-stance-kettlebell-windmill":"x-kettlebell-windmill","x-straight-bar-cable-curl":"cable-curl","x-straight-bar-reverse-cable-curl":"x-reverse-cable-curl","x-straight-bar-reverse-triceps-pushdown":"x-reverse-grip-triceps-pushdown","x-straight-bar-triceps-pushdown":"triceps-pressdown","x-straight-arm-dumbbell-pullover":"x-dumbbell-pullover","x-straight-arm-weight-plate-russian-twist":"x-weight-plate-russian-twist","x-strict-press":"x-barbell-overhead-press","x-strongman-sandbag-bearhug-carry":"x-sandbag-bear-hug-carry","x-strongman-sandbag-squat":"x-sandbag-squat","x-suitcase-bulgarian-split-squat":"x-dumbbell-bulgarian-split-squat","x-suitcase-curtsy-drop-lunge":"x-dumbbell-curtsy-squat","x-suitcase-curtsy-squat":"x-dumbbell-curtsy-squat","x-suitcase-dumbbell-squat":"x-dumbbell-squat","x-suitcase-kettlebell-squat":"x-kettlebell-squat","x-suitcase-long-step-walking-lunge":"x-dumbbell-walking-lunge","x-suitcase-single-leg-standing-calf-raise":"x-dumbbell-single-leg-standing-calf-raise","x-suitcase-squat":"x-dumbbell-squat","x-sumo-stance-dumbbell-good-morning":"x-dumbbell-good-morning","x-sumo-stance-dumbbell-romanian-deadlift":"x-dumbbell-sumo-romanian-deadlift","x-superman-from-floor":"x-superman-raise","x-supinated-alternating-high-row-machine":"x-supinated-high-row-machine","x-supinated-alternating-incline-chest-press-machine":"x-supinated-incline-chest-press-machine","x-supinated-bottom-up-high-row-machine":"x-supinated-high-row-machine","x-supinated-cable-lat-pulldown-machine":"x-reverse-grip-lat-pulldown","x-supinated-cable-rope-lat-pulldown":"x-reverse-grip-lat-pulldown","x-supinated-eccentric-pull-up":"x-supinated-grip-pull-up-negative","x-supinated-hanging-knee-tuck":"x-hanging-knee-raise","x-supinated-horn-grip-romanian-deadlift":"x-goblet-romanian-deadlift","x-supinated-kettlebell-prone-row":"x-kettlebell-prone-row","x-supinated-l-pull-up":"x-supinated-l-sit-pull-up","x-supinated-passive-hang":"x-dead-hang","x-supinated-pull-up":"x-chin-up","x-supinated-ring-row-hold":"x-ring-row-hold","x-supinated-snatch-grip-deadlift":"x-snatch-deadlift","x-supinated-straight-arm-cable-rope-pulldown":"x-standing-supinated-cable-straight-arm-pulldown","x-supinating-dumbbell-curl":"x-dumbbell-curl","x-supine-hamstring-stretch":"x-lying-hamstring-stretch","x-supine-triceps-dumbbell-extension":"x-dumbbell-skull-crusher","x-suspended-dip":"x-ring-dip","x-suspended-push-up":"x-ring-push-up","x-suspended-row":"x-ring-row","x-table-body-row":"x-inverted-row","x-tall-box-step-up":"x-step-up","x-tall-plank":"x-high-plank","x-tall-split-jerk":"x-tall-jerk","x-tall-kneeling-1-25-rep-ez-bar-curl":"x-ez-bar-curl","x-tall-kneeling-1-25-rep-kettlebell-horn-curl":"x-kettlebell-horn-curl","x-tall-kneeling-1-25-rep-reverse-ez-bar-curl":"x-reverse-ez-curl","x-tall-kneeling-alternating-cable-overhead-press":"x-tall-kneeling-cable-overhead-press","x-tall-kneeling-alternating-dumbbell-curl":"x-dumbbell-curl","x-tall-kneeling-alternating-dumbbell-press":"x-tall-kneeling-dumbbell-press","x-tall-kneeling-alternating-kettlebell-press":"x-tall-kneeling-kettlebell-press","x-tall-kneeling-band-pull-aparts":"x-band-pull-apart","x-tall-kneeling-band-pulldown":"x-band-pulldown","x-tall-kneeling-barbell-overhead-triceps-extension":"x-barbell-overhead-triceps-extension","x-tall-kneeling-cable-overhead-extension":"x-overhead-cable-triceps-extension","x-tall-kneeling-cable-overhead-press-with-bar":"x-tall-kneeling-cable-overhead-press","x-tall-kneeling-cable-triceps-pushdown":"triceps-pressdown","x-tall-kneeling-double-cable-pulldown":"lat-pulldown","x-tall-kneeling-double-dumbbell-hammer-curl":"x-dumbbell-hammer-curl","x-tall-kneeling-double-landmine-press":"x-landmine-tall-kneeling-press","x-tall-kneeling-dumbbell-curl":"x-dumbbell-curl","x-tall-kneeling-dumbbell-hammer-curl":"x-dumbbell-hammer-curl","x-tall-kneeling-dumbbell-overhead-triceps-extension":"x-dumbbell-overhead-triceps-extension","x-tall-kneeling-ez-bar-curl":"x-ez-bar-curl","x-tall-kneeling-kettlebell-crush-grip-curl":"x-kettlebell-horn-curl","x-tall-kneeling-kettlebell-horn-biceps-curl":"x-kettlebell-horn-curl","x-tall-kneeling-kettlebell-horn-pallof-press":"x-kettlebell-horn-pallof-press","x-tall-kneeling-kettlebell-horn-triceps-extension":"x-kettlebell-overhead-triceps-extension","x-tall-kneeling-landmine-oblique-twist":"x-landmine-russian-twist","x-tall-kneeling-pronated-band-pull-aparts":"x-band-pull-apart","x-tall-kneeling-reverse-ez-bar-curl":"x-reverse-ez-curl","x-tall-kneeling-reverse-triceps-pushdown":"x-reverse-grip-triceps-pushdown","x-tall-kneeling-single-arm-cable-extension":"x-cable-single-arm-triceps-extension","x-tall-kneeling-single-arm-cable-row":"x-single-arm-cable-row","x-tall-kneeling-single-arm-cable-triceps-pushdown":"x-single-arm-cable-triceps-pushdown","x-tall-kneeling-single-arm-dumbbell-curl":"x-single-arm-dumbbell-curl","x-tall-kneeling-single-arm-dumbbell-hammer-curl":"x-single-arm-dumbbell-hammer-curl","x-tall-kneeling-top-down-cable-overhead-press":"x-tall-kneeling-cable-overhead-press","x-three-way-ab-wheel-rollout":"x-ab-wheel-rollout","x-three-quarter-sit-up":"x-sit-up","x-toe-touchers-stretch":"x-standing-toe-touches-stretch","x-toes-elevated-barbell-romanian-deadlift":"x-romanian-deadlift","x-toes-elevated-bodyweight-jefferson-curl":"x-slant-board-bodyweight-jefferson-curl","x-toes-elevated-donkey-calf-raise":"x-donkey-calf-raise","x-toes-elevated-dumbbell-romanian-deadlift":"x-dumbbell-romanian-deadlift","x-toes-in-prone-leg-curl-machine":"x-lying-leg-curl","x-toes-in-seated-leg-curl-machine":"x-seated-leg-curl","x-top-down-alternating-arnold-press":"x-arnold-press","x-top-down-alternating-decline-dumbbell-bench-press":"x-decline-dumbbell-bench-press","x-top-down-alternating-dumbbell-bench-press":"x-dumbbell-bench-press","x-top-down-alternating-dumbbell-floor-press":"x-dumbbell-floor-press","x-top-down-alternating-dumbbell-push-press":"x-dumbbell-push-press","x-top-down-alternating-incline-dumbbell-bench-press":"x-incline-dumbbell-bench-press","x-top-down-alternating-kettlebell-bench-press":"x-kettlebell-bench-press","x-top-down-alternating-kettlebell-push-press":"x-kettlebell-push-press","x-top-down-arnold-dumbbell-press":"x-arnold-press","x-top-down-bent-over-dumbbell-row":"x-dumbbell-row","x-top-down-cable-curl":"cable-curl","x-top-down-cable-fly":"x-cable-fly","x-top-down-cable-overhead-press":"x-cable-shoulder-press","x-top-down-dumbbell-curl":"x-dumbbell-curl","x-top-down-dumbbell-gorilla-row":"x-double-gorilla-dumbbell-row","x-top-down-dumbbell-press":"x-dumbbell-shoulder-press","x-top-down-dumbbell-prone-row":"x-chest-supported-incline-dumbbell-row","x-top-down-incline-dumbbell-curl":"x-incline-dumbbell-curl","x-top-down-kettlebell-gorilla-row":"x-kettlebell-gorilla-row","x-top-down-kettlebell-prone-row":"x-kettlebell-prone-row","x-top-down-neutral-grip-alternating-dumbbell-floor-press":"x-dumbbell-neutral-grip-floor-press","x-top-down-neutral-grip-dumbbell-press":"x-neutral-grip-dumbbell-overhead-press","x-top-down-pronated-dumbbell-prone-row":"x-pronated-dumbbell-prone-row","x-top-down-romanian-deadlift":"x-romanian-deadlift","x-top-down-seated-cable-chest-press":"x-seated-cable-chest-press","x-top-down-single-arm-cable-fly":"x-single-arm-cable-fly","x-top-down-supinated-dumbbell-prone-row":"x-supinated-dumbbell-prone-row","x-top-down-supinated-grip-dumbbell-press":"x-standing-supinated-grip-dumbbell-press","x-top-down-supinated-incline-chest-press-machine":"x-supinated-incline-chest-press-machine","x-top-of-ring-row-hold":"x-ring-row-hold","x-towel-kettlebell-curl":"x-rope-kettlebell-curl","x-treadmill":"x-treadmill-running","x-treadmill-jogging":"x-treadmill-running","x-triceps-dumbbell-kickback":"x-dumbbell-triceps-kickback","x-triceps-overhead-extension-with-rope":"x-overhead-cable-triceps-extension","x-tripod-dumbbell-elbowing-row":"x-dumbbell-three-point-elbowing-row","x-tripod-kettlebell-elbowing-row":"x-tripod-kettlebell-hip-row","x-two-arm-dumbbell-row":"x-dumbbell-row","x-two-arm-kettlebell-clean":"x-double-kettlebell-clean","x-two-arm-kettlebell-jerk":"x-double-kettlebell-jerk","x-two-arm-kettlebell-military-press":"x-kettlebell-press","x-two-arm-kettlebell-row":"x-kettlebell-row","x-underhand-cable-pulldown":"x-reverse-grip-lat-pulldown","x-underhand-pull-up":"x-chin-up","x-walkout-to-push-up":"x-inchworm-push-up","x-wall-assisted-dumbbell-romanian-deadlift":"x-dumbbell-romanian-deadlift","x-wall-assisted-single-leg-romanian-deadlift":"x-dumbbell-single-leg-romanian-deadlift","x-wall-leaning-single-leg-calf-raise":"x-single-leg-bodyweight-calf-raise","x-weight-plate-front-raise":"x-front-plate-raise","x-weight-plate-halo":"x-plate-halo","x-weighted-anchored-sit-up":"x-weighted-sit-up","x-weighted-dip":"x-weighted-strict-bar-dip","x-weighted-forearm-plank":"x-weighted-plank","x-weighted-hanging-leg-tucks":"x-weighted-hanging-knee-tucks","x-weighted-hanging-tuck":"x-weighted-hanging-knee-tucks","x-wide-stance-air-squat":"x-plie-squat","x-wide-stance-band-hip-thrust":"x-band-barbell-hip-thrust","x-wide-stance-barbell-hip-thrust":"x-barbell-hip-thrust","x-wide-stance-bodyweight-windmill":"x-standing-windmill","x-wide-stance-box-squat":"x-box-squat","x-wide-stance-dumbbell-good-morning":"x-dumbbell-good-morning","x-wide-stance-dumbbell-hip-thrust":"x-dumbbell-hip-thrust","x-wide-stance-dumbbell-windmill":"x-dumbbell-windmill","x-wide-stance-goblet-good-morning":"x-sumo-stance-goblet-good-morning","x-wide-stance-hip-thrust":"x-hip-thrust","x-wide-stance-plank":"x-plank","x-wide-stance-russian-swing":"swing","x-wide-stance-stiff-legs":"x-sumo-romanian-deadlift","x-wide-grip-pulldown-behind-the-neck":"x-behind-the-neck-cable-lat-pulldown","x-wide-stance-good-morning":"x-sumo-good-morning","x-alternating-seated-zottman-curl":"x-seated-dumbbell-zottman-curl","x-tall-kneeling-zottman-curl":"x-zottman-curl","x-alternating-incline-biceps-curl":"x-incline-dumbbell-curl","x-cable-powell-raise":"x-powell-raise","x-ez-bar-spider-curl":"x-spider-curl","x-slow-motion-kettlebell-swing-and-snatch":"swing","x-deadlift-conventional-and-sumo":"x-deadlift","x-deadlift-and-hip-hinge":"x-deadlift","x-single-and-double-suitcase-deadlift":"x-double-kettlebell-deadlift","x-medium-and-wide-grip-push-up":"push-up","x-push-up-close-and-wide-hand-positions":"push-up","x-front-back-squat-to-a-bench":"x-box-squat","x-front-rack-back-squat":"x-front-squat","x-squat-stance":"x-air-squat"};

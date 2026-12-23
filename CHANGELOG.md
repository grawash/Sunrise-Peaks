# Sunrise Peaks — Changelog

The game was called Sunset GP until 2026-12-18. Older entries below use that name.

## 2026-12-23

### Changed: app ID
- **The phone app's ID** is now `com.locomotiongames.sunrisepeaks`. Phones treat it as a new app, so test versions installed before this stay separate and progress starts over.

## 2026-12-19

### Fixed: combo score covering the race position
- **In boss and street races** the combo now sits below your position ("1ST / 6"), on phones and computers. On phones it is also smaller during a race, and pop-up messages moved down to make room.

### New: redesigned Sport Bike and rider
- **The bike** is a new model in the same cut-facet style as the cars: one full fairing with a pointed nose and twin headlights, racing stripes in the accent colour, a visible engine, gold forks, a chain, spoked rims, a wider rear tyre and twin exhausts under the tail, each with its own nitro flame.
- **The rider** wears racing leathers in the bike's colour, with a back hump, knee guards, boots, gloves and a proper full-face helmet.
- In a crash the nose, screen, tail and exhaust still break off, now together with their stripes and lights. The menu and garage pictures show the new bike.

### Fixed and changed: nitro in the air, and hills
- **Nitro does nothing in mid-air** any more. Holding it during a jump used to add speed without limit. It also uses no nitro until you land.
- **Hills change your speed:** climbing costs acceleration and top speed, going downhill gives a little extra. A 10% climb takes about 25 to 30 km/h off the top speed. It applies to opponents, bosses and police too, so races and chases stay fair.
- **Ghost laps start over,** because the old ones were driven without hills slowing the car.

### Changed: simpler main menu, and bosses unlock cars
- **Quick Race asks for the track:** pick one and the race starts. The bar at the bottom of the menu now only has the vehicle and the weather. The zone is chosen on the Adventure map, as before.
- **Cars go on sale zone by zone:** a top 3 finish in a zone's boss race puts the boss's car on sale in the Garage, and beating the boss still wins it for free. Before, every car could be bought from the start. Cars you already own stay yours.
- **Garage:** cars that aren't on sale yet show their zone and how to get them, with a button that opens the map there.
- **"Next" on the results screen** only suggests things you can really buy.

### New: zones and boss races in Adventure
- **Six zones**, each with its own road and 8 stations: Green Valleys, Sunny Coast, Sakura Valley, Autumn Woods, Mountain Pass and Snowy Highlands. They run from 29 to 79 km, and the gaps between stations grow from zone to zone.
- **Zone map:** Adventure opens a map with every zone, the stations reached, and the boss and their car. Pick a station there to start from.
- **Boss race:** reaching station 8 ends the drive and opens a race against the zone's boss and four others. There is no traffic, police or fuel use. It can be raced again as often as you like without driving the zone again, also from the pause menu.
- **Top 3 opens the next zone.** Beating the boss is optional, and wins their car in their own paint. If you already own that car, you get 30% of its price and the boss's paint in the Garage instead.
- **Bosses:** MOSS (Terra 4x4), MARLIN (Muscle), HANA (Sport Bike), EMBER (GT Coupe), GRANITE (Kaido R) and AURORA (Rosso 88).
- **Prize money:** $3,000, $1,800 or $1,000 for the top 3, times the zone's number. It is paid in full for a better place than before, and 25% otherwise.
- **Stations in zones** pay $400 plus $100 x their number, times the zone's number, once only.
- **Landmarks:** a windmill, a lighthouse, a pagoda, a giant maple, an observatory and ice crystals stand at the last stations. A start arch shows the zone's name, or the boss's.
- **Grand Tour:** the 60-station road below is now the seventh stop on the map and opens after the last boss. Players who already reached stations on it keep them, and have it open from the start.

### New: app icon and splash screen
- **App icon:** the red Hot Hatch in front of the mountains and the rising sun, drawn by hand as vector shapes. On Android it comes in layers, so it fits any icon shape, and has a one-colour version for themed home screens.
- **Splash screen:** the same picture with the game's title. On Android it stays until the menu is ready, so there is no blank or half-loaded screen at startup. The title needs Android 12 or newer.

### New: graphics levels and automatic quality
- **Four levels: Low, Medium, High and Ultra.** They replace Quality and Performance. Ultra is pixel-for-pixel the old Quality. Low shows scenery to 560 m instead of 820 m, with simpler shadows, less glow and less grass, and draws about half as much per frame.
- **Auto (the default):** the first drive starts with a short speed test that picks a level. While driving, the game steps down if frames get slow and tries a step up once they are smooth. It remembers the result for that device. Tap Auto again in Settings to run the test again.
- **Resolution drops last,** and goes back up if lowering it didn't help. It never goes below 85% of normal, and only if 30 FPS is out of reach. Before, resolution was the only thing that changed and it went down to 70%.
- **Even frame rate on slow phones:** when about 50 FPS can't be held, frames are spaced evenly at 30, 40 or 45 FPS, whatever fits the screen's refresh rate.
- **No more slow motion** below 20 FPS. The game keeps real time down to about 7 FPS.
- **Smoother scenery loading:** each piece of scenery is built in about 140 small steps over several frames instead of all at once.
- **Lighter traffic, on every level:** distant cars are drawn as one piece instead of about 18 to 34.
- **FPS counter, Details:** a third option shows frame time, resolution, quality level, how much is drawn, the speed test result and the graphics chip.

### Changed: game balance
- **Smaller tanks:** the Hot Hatch starts with 3.0 km of range (it was 4.7 km), which gets a new player to station 2 or 3 instead of through the whole first zone. Each tank level adds about two more stations, and level 3 is enough for the boss. The other cars follow the same pattern in the zone they suit.
- **Tank upgrades:** the early levels add less and the last one more (4.8× the factory range, was 4.2×). Level 3 is cheaper. Tanks already bought now give less range.
- **Empty tank:** the car stops soon after the engine cuts out. It used to roll on for about a kilometre.
- **Speeds are 7% lower** for every car, with rivals, police and bosses lowered to match. Multiplayer is unchanged. Ghost laps start fresh.
- **Police can be outrun:** they used to be a little faster than you and never gave up on the open road. Now they start about level with your car and slowly tire. Clean, fast driving loses them in about a minute, longer at high heat and sooner with upgrades. They give up at 380 m (was 420 m).

### Changed: street races
- **They start by themselves:** drive up to a parked racer and they pull out, match your speed, and the race is on once you're side by side. There's no button, stop or countdown any more.
- **Levels:** racers start at level 1, and every win makes the next one a level harder and worth $250 more, up to $3,000. Losing keeps the level. Each car has its own level, because rivals are matched to the car. Before, the level came from police heat.
- A factory car can win the first few levels. After that you need upgrades. The pace levels off at about what a fully upgraded car can beat.
- While the police are after you, racers stay parked.

### Fixed: street lamps vanishing
- Lamps you hit in Adventure disappeared instead of falling, because the falling lamp was placed far away from the road. They tip over and stay on the ground again.

### Changed: steering on phones
- **Faster response:** the car follows tilt and touch about three times sooner, and straightens up just as fast when you level the phone.
- **Same feel at every speed:** full tilt now asks for the grip the tyres have at that speed. Before, tilting too far at high speed spun the car. Sliding now comes from the Drift button.
- **Steadier:** steering while braking hard, or while using nitro in a corner, no longer spins the car.
- **Sensitivity for touch steering too:** Low, Medium and High, saved separately from tilt. Full tilt now takes 26°, 19° or 14° (it was 34°, 25° or 18°).
- **Auto-accelerate is on by default** and hides the gas button. Turn it off in Settings. Anyone who already chose a setting keeps it.
- **Fixed:** in portrait with tilt steering, the nitro button covered the speed.
- Keyboard and controller steering are unchanged.

### New: Adventure mode (replaces Cruise)
- **Fixed roads:** a road is the same on every drive. The first one (now the Grand Tour) has 60 fuel stations over about 860 km. The first is 2.4 km from the start, and each gap is longer than the one before, up to 26 km.
- **Fuel:** the car burns fuel, and nitro burns it faster. The panel shows the fuel bar and the range left, with warnings when fuel is low. When the tank is empty the engine cuts out and the car rolls to a stop.
- **Progress bar:** the top of the screen shows how far you are between the last station and the next one. The lighter part is how far your fuel will take you, and the red part is out of reach.
- **Finding the station:** road signs 1 km and 500 m before it, then a simple sunset-coloured arrow at the top of the screen and another over the station.
- **Stations:** driving past one instantly fills the tank and nitro and repairs the car, for free. There's no need to stop.
- **Checkpoints:** reaching a new station pays $500 plus $100 × its number, once only, whichever car you drive. New drives start from the last station reached, or any earlier one you pick. This replaces the region picker.
- **Out of fuel screen:** shows the drive's stats and how far the next station was. It also shows the next thing worth buying and how close you are to it, with a button to the Garage. In the phone app, watching an ad fills the tank and the drive continues. Otherwise restart from the last station.

### New: money, locked cars and paid upgrades
- **Earning:** drifts, near misses, big air and speed traps (when the combo is banked), street races, police escapes, new stations, Quick Race finishes and the Daily Run. Getting busted costs 10% of your money, at most $1,000.
- **Cars:** everyone starts with the Hot Hatch. The others cost $15,000 (Terra 4x4), $25,000 (Muscle), $35,000 (Sport Bike), $50,000 (GT Coupe), $80,000 (Kaido R) and $150,000 (Rosso 88).
- **Real steps between cars:** top speeds now run from 168 km/h (Hot Hatch) to 288 km/h (Rosso 88), with matching acceleration, grip, brakes and nitro. Before, every car was between 206 and 228 km/h and nitro took them all to the same speed. Pricier cars also have bigger tanks.
- **Upgrades cost money**, and parts you buy stay yours. Each has 5 levels, and a fully upgraded Hot Hatch reaches 197 km/h. The new **Fuel tank** upgrade has 6 levels and takes the range up to 4.8×. Paint and looks are still free.
- **Existing players:** cars and free upgrades from before are locked again. Paint and looks are kept.
- **Rivals and police** are matched to your car's class, so upgrades are what put you ahead. Ghost laps start fresh, because the cars drive differently.
- **Multiplayer:** all cars stay open there, with factory performance, no fuel and no money. Its Cruise option is now called Open Road.

### Changed: Garage
- **Upgrades first:** each part shows what it does in real numbers (for example "Top speed 168 → 174 km/h"), its level and its price. One tap buys and fits it. The fuel tank is marked when the next station is out of range.
- **All cars in a row** with prices. Locked cars show how they compare with yours and what they reach fully upgraded.
- **Green marks** show when you can afford something: on the Garage button in the menu and on every results screen, on the cars, and next to your money while driving.
- **Simpler:** paint and looks save as you change them. Drive takes the car straight out, Back returns to where you were.

### Changed: fuel stations
- **New model:** pumps with hoses on islands, a canopy with a proper sign, a shop with windows, vending machines and a price sign at the entry. Nothing glows by day. The lights come on at night.
- **Clear entry:** the price sign no longer stands in the lane to the pumps.
- **Clear grounds:** city blocks, houses, lanterns, rocks, trees and bushes no longer appear on a station's forecourt or in its entry lanes.
- **Level ground:** the road and the ground around a station are now flat.

### New: ads in the phone app (AdMob)
- **Full-screen ads at breaks:** an ad can appear when you tap a button on a results screen, and the button does its job once the ad is closed. Ads never show during a drive, not in the first 3 minutes, at least 3 minutes apart, and only after 2 or more results screens.
- **Consent:** players who need one get Google's consent form, and an AD PRIVACY button in Settings lets them change their choice. iPhones also show Apple's tracking prompt.
- **Test ads for now:** the app uses Google's test ads until real AdMob IDs are set (see `mobile/README.md`).
- **Sound:** the game goes silent while an ad is up.

### Changed
- **Tilt layout:** nitro moved to the left, above brake and next to drift. Gas is alone on the right and a little bigger, and the speedometer moved down into the freed space.
- **Smoother frame rate in the app:** Android apps often get 60 Hz by default, while Chrome gets 90 or 120 Hz. The app now asks for the screen's highest refresh rate.
- **Adaptive resolution on phones:** if the frame rate drops below about 48 fps during a drive, the game lowers the resolution in steps, down to 70%. It raises it again once things are smooth. The FPS counter shows the current resolution when it's lowered.
- **Less overhead in the app:** the game's log messages are no longer passed to Android.

## 2026-12-18

### Renamed: Sunrise Peaks (formerly Sunset GP)
- **Why:** "Sunset GP" was too close to Sunrise GP, an existing retro arcade racer on Switch, Steam, Xbox and PlayStation.
- **Logo:** the menu logo reads SUNRISE PEAKS, drawn in the same blocky italic letters as before, with new R, I, A and K. The Japanese line under it is now サンライズ・ピークス, shown in the device's own Japanese font, since the old built-in font only had the old title's characters.
- **In the game:** the start gantry and the flag banners on the race tracks, the default number plate (now SUNRISE), the tab title, the garage header, Daily Run share text and photo-mode file names.
- **App:** named Sunrise Peaks, with its own app ID.
- **Saves are kept:** stored progress and settings still use the same internal keys, so nothing is lost.
- **Not yet updated:** the showcase screenshots (`sunset-gp-01…11.png`) and the thumbnail still show the old logo.

### New: phone build (Android + iOS)
- **App project:** the new `mobile/` folder wraps the game into Android and iOS apps with Capacitor. See `mobile/README.md`. The apps run in landscape and full screen, and keep the screen on.
- **No multiplayer in the app for now:** the Multiplayer button and the fullscreen buttons are hidden, and invite links are ignored.
- **Android back button:** closes menus and pop-ups, pauses or resumes a drive, and leaves the app from the main menu.
- **Saves survive storage wipes:** heat, the Daily streak, the garage and settings are also kept in native storage and restored if the phone clears the app's web storage.
- **Daily Run share cards** in the app only carry a link once one is set at build time, instead of the app's internal `localhost` address.

### New: tilt steering (phones)
- **Steer by tilting:** turn the phone like a steering wheel. It's the default on touch screens and works in either landscape direction, however far back you hold the phone.
- **Settings:** Settings → Steering switches between Tilt and Touch. Tilt Sensitivity sets full lock at about 34°, 25° or 18°, and there's a small dead zone around centre.
- **Re-centring:** the straight-ahead position is taken from how you're holding the phone when a drive starts or resumes.
- **Tilt layout:** with tilt on, the touch wheel goes away. Brake and drift move under your left thumb, gas and nitro stay on the right, and a small indicator at the bottom shows how far you're steering.
- **iPhone permission:** iPhones ask for motion permission on the first tap. If it's refused, or the phone has no tilt sensor, the game switches to touch steering and says so.

### Changed
- **Auto-pause:** switching apps or tabs, taking a call or locking the screen now pauses the drive and silences the audio.

### New: breakable street lamps (Cruise and race tracks)
- Hit a street lamp at speed and it snaps off at the base, tips over in the direction you hit it, bounces once and lies on the ground. Its light goes out, the lamp glass shatters, and you get sparks and a clang. You also lose some speed and take a little damage. In Cruise it also adds a small "LAMP DOWN +50" combo hit.
- At a crawl (under about 18 km/h) a lamp is a solid pole you can't push over.
- The whole pole counts, so a car in the air still hits it.
- **Cruise:** cops chasing you off-road knock lamps over too. Fallen lamps stay where they fell until you're far away, and a road section you come back to later has its lamps standing again.
- **Race tracks:** the lamps between the road and the barrier can be knocked over too, including by AI racers. Fallen lamps stay down for the rest of the race, and every new race or restart starts with all of them standing.
- In multiplayer, knocked-over lamps aren't synced: other players still see them standing.

### Fixed: police cars overlapping
- Police cars now collide with each other, on the road and off it, so two cops can no longer occupy the same space.
- A cop that comes up behind another one moves to the other side of the lane instead of driving into it.

### New: Daily Run
- **One road a day:** a new "Daily Run" button in the main menu. The calendar date picks the world (road, scenery and starting zone), so everyone gets the same route that day. Traffic and street racers still vary between runs.
- **3-minute score attack:** a 3-2-1 countdown, then 3 minutes to score. Banked combos (near misses, drifts, big air, speed traps) count in full, beating a street racer is worth +2,500 and escaping the cops +1,500 per star. Getting busted costs 2,000, and every 10 m driven adds 1 point. The last 10 seconds turn red and tick.
- **Police waves:** the cops come at fixed times (0:45 with one car, 1:50 with two), not from your career heat, so every run is fair.
- **Run HUD:** top right, showing the timer, score and six 30-second blocks that fill in as you drive.
- **Result card:** your score, eight stats (including your farthest distance off-road) and a **Share** button. On a phone it opens the share sheet; elsewhere it copies a text card to the clipboard:
  ```
  Sunset GP · Daily #1 🌅
  🏁 48,210 pts · ×10 combo
  🚓 2 escaped · ⚡ 287 km/h
  🌲 412 m off-road
  🟩🟩🟨🟩🟥🟩
  🔥 3-day streak
  ```
  Each square is a 30-second block: 🟩 2,500+ points, 🟨 some points, ⬛ none, 🟥 crashed, busted or reset.
- **Official runs and streaks:** the first finished run of the day is the official one. It's the one you share, and it counts towards your day streak. Later runs are practice and only update today's best. Quitting mid-run doesn't count. The menu button shows today's number, your official score and your streak.
- Car swapping is disabled during a Daily Run.
- **Main menu fit:** with five mode buttons, the first one covered the logo's subtitle on landscape screens. In landscape the buttons are now a little shorter, so all five fit below the logo. Portrait layouts keep full-size buttons.

### Improved
- **Nitro flames:** each exhaust now shoots a layered jet flame: a white-hot core, a blue body, a faint outer plume and a row of shock diamonds, fading out towards the tail. The flame grows in when you hit nitro and flickers smoothly. Neon weather turns it pink as before.
- **Nitro sparks:** the line of big blue balls left on the road is gone. Small hot sparks fly off around the flame, with a faint heat shimmer behind.

### Changed
- **Nitro recharge threshold:** when the tank runs dry, nitro locks until it has refilled to 25%, so holding the button no longer spends every drop the moment it trickles back. The nitro bar turns red while locked, and a short beep plays when nitro is ready again.

### Fixed (Cruise, off-road)
- **Teleporting off-road:** driving across the countryside could pull the car many metres sideways onto a bridge deck, onto the railway track or into a tunnel. Bridges and tunnels now only hold the car when it is actually on the deck or inside the tunnel.
- **Teleporting into tunnels from the mountain:** driving over a hill above a tunnel no longer drops you into it.
- **Invisible bridge walls:** the walls on bridges reached all the way to the sky. They are now as tall as the railings (about 1.3 m), so a car in the air can sail over the edge and fall.
- **Trees had no collision:** trees, palms, large boulders, pagodas and wind turbines now stop the car, and hitting one at speed causes damage. Bushes, grass and flowers can still be driven through.
- **Police "evaded" right away off-road:** the cops now leave the road and chase you across open country, going around trees, buildings and lakes. They rejoin the road when you do. If you're already off-road when a chase starts, they come at you across the fields. You can still escape by getting 420 m clear.

## 2026-12-12

### New (Cruise)
- **Combos:** near misses (+60), oncoming near misses (+100), drifts (scored by length and angle), big air and fast speed-camera passes each add to a combo, up to ×10. Stop scoring for 4 seconds and the combo banks into heat (points × multiplier ÷ 25). Crashing, getting busted or resetting the car loses it.
- **Speed cameras:** roadside camera posts every 1.3–2.6 km. Passing one flashes it and shows your speed and your all-time best. Passes at 140 km/h or more also add a "SPEED TRAP" combo hit. The HUD shows the distance to the next camera.
- **Drive summary:** leaving Cruise after at least 300 m shows a card with distance, time, top speed, best combo, near misses, races won, cops escaped and heat earned. "Drive again", or Enter, starts a new drive.
- **Three new cars:**
  - **HOT HATCH:** short and nimble, with the best grip and a lower top speed.
  - **KAIDO R:** a four-door JDM tuner sedan with a tall rear wing and a loose, drift-happy rear.
  - **TERRA 4X4:** a lifted rally wagon with big tyres, arch flares, a roof rack and a lamp bar. It barely slows down on grass and gravel.
  - All three are in the main menu and the multiplayer lobby.
- **Change car mid-drive:** press **V** in Cruise to cycle cars (**Shift+V** goes back), or pick one under "CHANGE CAR" in the pause menu. You keep your position and speed, and the new car arrives undamaged. Swapping is blocked during street races and in multiplayer.
- Traffic now includes the new bodies, and the police drive white KAIDO R sedans.

### Mobile controls
- **Analog steering:** put a thumb down anywhere on the left side of the screen and slide left or right. The steering pad jumps to your thumb, and how far you slide sets how hard you steer.
- **Buttons:** gas, brake, a new **DRIFT** (handbrake) button and nitro sit in a thumb arc on the right. Each lights up while pressed.
- **Top buttons:** pause, camera, reset car, change car (Cruise only) and fullscreen. Fullscreen also locks to landscape where the browser allows it.
- **AUTO-ACCELERATE** option in Settings (touch devices only). Brake still works.
- **Phone HUD:** the speedometer becomes a compact readout with a nitro bar so it no longer covers the buttons. The Cruise panel and minimap are smaller.
- Short vibration on crashes (Android).
- Supports notched screens (safe-area insets).
- A "rotate your phone" hint and a non-overlapping layout in portrait.
- Compact pause and summary screens on short displays.

## 2026-12-10

### New
- **Police chases (Cruise).** The cops come after you each time your heat passes a multiple of 300.
  - They spawn behind you with a WANTED banner and a siren that gets louder as they close in.
  - **Number of cops:** 1 at first, up to 3 at high heat.
  - **Cop cars:** white, with a flashing red/blue light bar.
  - **How they drive:** slightly slower than your top speed. They slow for bends, weave round traffic and try to ram you.
  - **Escape:** get 420 m clear and they give up ("EVADED"). You keep your heat.
  - **Busted:** stay stopped next to a cop for 2.5 s and you lose 150 heat.
  - **HUD:** shows WANTED stars and a "LOSE THEM %" bar.
  - Street races are locked while you're wanted.
  - Hard crashes into traffic add +10 heat.
- **Sakura Valley zone (Cruise).** A Japanese countryside zone between the green valleys and the coast, announced with a "SAKURA VALLEY" banner.
  - **Trees:** cherry trees line the road and fill the groves, with falling petals and pink petals scattered on the road.
  - **Rivers:** winding through the valley. The road crosses them on red-railed bridges, and red arched footbridges cross them elsewhere.
  - **Ponds:** with lily pads, lotus flowers, stones and stone lanterns.
  - **Volcano:** a snow-capped volcano on the horizon. It is faceted, with ridges, gullies, a ragged crater rim and snow that tints with the sky.
  - **Hamlets:** tiled-roof houses with white walls behind stone walls and wooden fences. Their windows glow at night.
  - **Shrines and landmarks:** roadside shrines with a torii, stone steps, lanterns and a small hall. Torii gates over the road, glowing stone lanterns and distant pagodas.
  - **Ground:** rice-paddy patchwork, boulders along riverbanks and bright green grass.
- **Isometric camera.** Pressing C now cycles chase → far → cockpit → isometric. The isometric view is a fixed diagonal from above that looks ahead of the car, and switches to the far camera inside tunnels.
- **Planes.** An airliner occasionally crosses the sky far away, leaving a contrail that fades.
  - **How often:** about every 1.5–3 minutes.
  - **Weather:** at night it shows a blinking light; none appear in rain.
- **Showcase screenshots.** Eleven 1920×1080 shots in the project root (`sunset-gp-01…11.png`): Sakura Valley, police chase, cherry road, Sakura at night, neon coast, rainy city, isometric camera, snowy bike, race start, autumn road and a street-race challenger.

### Improved
- **Engine sound.** Rebuilt from individual cylinder firings, so it has a lumpy idle and a soft burble when you lift off.
  - Each vehicle has its own character: V8 muscle, V6 GT, V12 ROSSO 88 and a four-cylinder bike.
  - The tone is warm rather than aggressive, and revs drop realistically on each upshift.
- **Drift and tyre sounds.** A natural tyre screech over a low rubber scrub, plus a gravel crunch when you drive off the tarmac.
- **Wet roads.** Reflections are now thin, flickering streaks instead of plastic-looking blobs. The road is darker and rippled.
- **Nitro feel.** The camera eases back, shakes gently and blurs slightly at the screen edges while boosting.
- **Main menu.** Cruise is now the first button, and Enter starts Cruise. Cruise is also listed first in the multiplayer lobby.

### Fixed
- Cruise built the first 1.3 km of road before choosing the starting zone, which could give that stretch the wrong terrain heights.
- A police car that overshot a stopped player would park ahead of them forever. It now reverses back to the player.

### Performance
- **Rendering:** Sakura Valley renders as fast as the green zone.
- **Scenery streaming:** new valley scenery takes about 3 ms longer per chunk (14 vs 11 ms). This only happens while new scenery streams in, not every frame.
- **Wet-road rework:** about 0.5 ms per frame.
- **Planes:** 2 draw calls while one is visible.

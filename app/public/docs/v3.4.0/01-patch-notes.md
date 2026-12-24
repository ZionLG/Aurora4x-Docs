**v3.4.0 Bug Fixes**

[Source: Aurora forum, post 1](https://aurora4x.com/t/version-3-4-0-patch-notes-unreleased/1444/1)

1.  Fixed error #1918 caused by a beam-only NPR capturing a missile-armed ship from another NPR and then trying to use it in combat.
2.  Fixed a bug preventing salvage ships getting the Aether Gate Detection techs from wrecks
3.  Fixed a #2185 bug that pops up if you have a shipyard at a colony with 0 workers available in the manufacturing sector.
4.  Fixed a problem where a ship can be selected twice for refit or repair if no other ships are eligible.
5.  Cleared the ship list summary line in Naval Organization when no ships are selected.
6.  Fixed a problem with the ‘Use Roman’ checkbox.
7.  Fixed a problem with escort fleets that are stationary but carrying out orders being moved back to their escort duty too soon.
8.  Added some parsing code to the game details window to check for incorrect text.
9.  ‘Update All’, when changing a formation template will not be applied if the formation has no existing template.
10.  Prevented a situation where a contract demand was reinstated after the loss of cargo, but the demand had changed to supply since it was issued.
11.  Missiles, including lurkers, now check if contacts are current when finding their own targets.
12.  Fixed potential duplication of alien class sensors.
13.  Ship Class notes field now saved correctly.
14.  Deleting a system also removes the orders of fleets heading to that system.
15.  Fixed error in adding upgraded ground units to unit series.
16.  Fixed error in determining unit series for ground unit replacement.
17.  Conventional industrial fractional output no longer dropped.
18.  Missile engines ignored when designing decoys.
19.  Preventing overloading of missiles from hangar in rare situations.
20.  Commanders are removed when ground formations are deleted due to a lack of units.
21.  Prevented turrets with zero tracking speed being added to other turrets.
22.  Prevented confusion between missiles and decoys when using auto-assign.
23.  Fixed bug in repeating shipyard tasks that use components.
24.  Added a check for raider cloak size to fix rare rounding error.
25.  Intra-system jumps are not added to the end of cycled orders if the fleet is using dynamic LPs.
26.  Research points from constructs for one ground capability will no longer be assigned to a different capability.
27.  You can no longer build prototype light naval units with light naval factories.
28.  Clicking on a DSP no longer shows a small asteroid in the sidebar
29.  Fixed bug that caused a star component to have the wrong letter.
30.  Using Promote or Replace CO on a ship with no commander no longer throws an error.
31.  Prevented galactic map systems from appearing as ‘hollow’ immediately after generation.
32.  Fixed problem with construct population not being selected from event click.
33.  Fixed issue with \[LOST\] contact locations being updated by NPR sensors.
34.  Fixed CMC potential tab to match spawning requirements.
35.  Fixed a bug that caused fleets to gain capabilities like ‘tanker’ or ‘cargo shuttles’ when applicable but never to lose them if the associated ships left the fleet.
36.  Fixed problems caused by ‘Build Replacements’ creating empty elements.
37.  Added check that targets are in the same system when firing on them or missiles are tracking them.
38.  Join Fleet and Begin Overhaul now checks for orbital facilities.
39.  Prevented creation of gas giant colonies via the naval organisation window.
40.  Fixed projected surface temp calculation in the Environment window.
41.  Fixed constant interrupt bug between two NPRs when a constant contact is mistakenly interpreted as a re-established contact.
42.  Fixed a problem with NPR terraforming.
43.  Terraformed asteroids now display correctly.
44.  Fixed #1996 error related to ground force tasks, that can appear after conquering an NPR.
45.  Fixed #3681 error caused by NPR capturing an enemy vessel, then trying to redesign it when tech improves, without the other components needed for that specific design.
46.  Fixed a bug preventing espionage revealing full data on classes that are already known.
47.  Fixed the formula text for active sensors and missile fire controls in the create component window.
48.  Fixed a #3822 display error when capturing an alien colony that holds prisoners of your race.
49.  Fixed a bug that applied updated crew design efficiency to existing classes with a deployment time under 3 months.
50.  Fixed a bug that detached parasites from squadrons when moving them as part of a sub-fleet.
51.  NPRs no longer start with the basic shield techs (1000 RP) during a no-shield game.
52.  Clearing the training queue for ground forces restores the unit numbers (1st, 2nd, 3rd, etc.)
53.  Fixed a bug that allowed formations with commanders to get free resupply.
54.  Player fleets on the civilian contract standing order that trigger a conditional order will resume the contract after the conditional moves are executed.
55.  Fixed a bug that could allow lost contacts to appear in two different systems at the same time.
56.  Fixed odd behaviour of the No Hostile Interrupt checkbox
57.  Fixed a bug that prevented the first order in a template being checked for Dynamic LP.
58.  Corrected a couple of display issues showing ‘oxygen’ instead of the breathable gas.
59.  Fixed a bug that would sometimes prevent explosion contacts being displayed.
60.  Temperature Dampening for hydro extent now only works with liquid hydrospheres.
61.  ‘Eligible Only’ checkbox now works for Academy assignments.
62.  Fixed a bug in the ship code that needed 20 berths per boat bay (instead of 5) when checking overcrowding.
63.  Fleet waypoints loaded correctly.
64.  Fixed a bug that could load ongoing acid attacks from a different game in the same database.
65.  Fixed research field display names for ancient construct summary.
66.  Removed duplication of racial construct bonus when two race populations are on the same body as a construct.
67.  Fixed a bug that prevented officers being captured when a ship surrenders.
68.  Create Habitable World now has a check that it will abandon the attempt after trying 200 times.
69.  Fixed various errors in Ship Class Templates, especially when the necessary tech is not available.

**v3.4.0 Minor Changes**

[Source: Aurora forum, post 1](https://aurora4x.com/t/version-3-4-0-patch-notes-unreleased/1444/1)

1.  Added more variety to the composition of NPR fleets
2.  Added the potential for heavier ground combat units for NPRs.
3.  Substantial performance improvement in turn execution speed.
4.  The training cost discount received for extreme temperature will now consider if extreme temperatures occur at any point in the orbit, not just at task creation time.
5.  Fractional industry can produce output, such as 0.5 construction factories.
6.  Added a Clear button for the damage control list.
7.  There should be fewer NPR interrupts for situations when it is less important for the NPR to reassess vs neutral NPRs.
8.  Carronades and Particle Beams count as one TL higher when checking for ground unit weapon strength.
9.  Changed the remaining tech lines from doubling to +60% at higher tech levels.
10.  Incomplete Salvage is an interrupt event by default.
11.  Removed the warning when retooling a shipyard with no existing class assignment.
12.  Added fallback code to automated energy weapon assignment to cover a situation where the fire controls don’t match the weapons.
13.  Added ‘species data’ to intelligence data results.
14.  Added ‘Known Missiles’ to the Intelligence window.
15.  Shortened about 100 tech system names
16.  Using Instant without sufficient tech points available will add those to progress rather than researching the target tech.

**Black Hole Flyby Disaster Scenario**

[Source: Aurora forum, post 3](https://aurora4x.com/t/version-3-4-0-patch-notes-unreleased/1444/3)

### Overview
This change adds a significant new Sol Disaster scenario.

A primordial black hole, between 0.1x and 0.8x the mass of the Sun, is on a course that will take it through the inner Sol system, starting far outside the Kuiper Belt and arriving in 30-50 years, depending on the scenario chosen. The disaster cannot be avoided, but humanity has decades of warning to prepare.

As it passes through the system, the black hole’s gravity can potentially reshape the orbit of every body around the Sun, causing massive changes in their orbital paths, or sending bodies off into deep space, never to return. This includes Earth, which might end up on a harsh, highly eccentric orbit, or occasionally lost altogether in a Space 1999-style scenario. Jupiter and the other gas giants and much of the outer system will be in chaos, with moons are torn from their planets and Trojan asteroids scattered. Nothing is actually destroyed by the black hole, but the solar system will look completely different after it passes

### Scenarios
There are three new options in the Disaster list when creating a game. The 30, 40 and 50 year scenario differ only in how much warning you receive and the starting point of the black hole. The black hole reaches its closest approach to the Sun at roughly the stated number of years after the game starts.

The black hole’s path is chosen at random when the game is created, within these limits:

*   Mass between 0.1 and 0.8 solar masses, most often around 0.5 to 0.7, approaching at 15 to 25 km/s.
*   The closest approach to the Sun will be between 1.0 and 2.8 AU.
*   Earth will either end up with a more eccentric orbit, or in rare cases be ejected from the system on a non-orbital path, or even captured in orbit of the black hole.

Everything else, including the fate of Mars, the outer planets and every moon, follows from the physics of the path that was randomly chosen within the constraints of the rules above.

_For example, this black hole has passed through the outer system, significantly disrupting the orbits of Uranus and Neptune. Pluto, accompanied by its moons, which are now on their own path, was torn out of orbit (from its original position on the right), sent hurtling across the system at 60 km/s, through the orbit of Saturn and is now approaching the Kuiper Belt on the opposite side on an interstellar trajectory. The Black hole is just outside the asteroid belt, heading for Jupiter._

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/2/25d3322107c2fddd32e3f64e07f5eeaca279139e.png)

### Detection and Estimates
The black hole is detected at the start of the game, far out beyond the planets. Its position is always known exactly, but its mass, speed and closest approach to the Sun are only estimates, which improve as it draws closer.

*   The estimate is revised once a year, on the anniversary of the game’s start.
*   Early estimates can be very misleading in terms of the course and predicted closest approach.
*   The margin or error shrinks steadily as the black hole nears the inner system.

### The Black Hole Forecast
The Black Hole Forecast button on the Tactical Map opens a window showing the predicted effect of the black hole’s estimated course on each body. There are nine predicted paths within each estimate, so the assessment shows a range of outcomes. The margin of error within these estimates will narrow as the estimate improves.

The summary at the top of the window provides the estimated mass, detection quality, date of the last revision, current distance and speed, and the expected closest approach to the Sun as a range of distances and dates. The various columns show the following:

*   **Current Orbit:** The Perihelion and aphelion of the current orbit, or ‘Escaping’ if on a path out of the system.
*   **Predicted Perihelion**: The closest distance to the Sun on the range of estimated orbits.
*   **Predicted Aphelion**: The furthest distance from the Sun on the range of estimated orbits.
*   **Temperature**: The potential range of surface temperature range on the new orbit
*   **Moons at Risk**: An estimate of the risk of moons being torn away, with the larger one specified by name.
*   **Outcome**: A general guide to the severity of the black hole’s effects on that body - Unaffected, Minor, Major, Severe, Ejection, Capture, Recaptured by Sun

Outcomes in red mean that the body could leave the system. A colony facing a severe change is shown in amber, and colonised bodies have their names in the colony colour. After the closest black hole approach to each body, the outcome column describes what is still to come: Stable, Minor, Major or Severe further change.

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/3/3809583f5953bef6ee37fd8c4c2990563cae8072.png)

If ‘Major bodies only’ is ticked, the forecast window shows planets and dwarf planets. Unticked, it adds asteroids and comets of at least 100 km radius. If ‘Show predicted orbits on map’ is ticked, the predicted orbital path for the current central estimate is shown on the tactical map. This may change as better data is received.

_Here are views with predicted paths on. Asteroids, comets and orbits are hidden._

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/f/f4003d7f85c38de63f6a074dee97b95928ae9e64.png)

_The inner system_

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/8/8ebdb1da379e8f34ad39352609b805870621aa61.png)

The forecast recalculates when the estimate is revised, when an option changes, or when the window is opened more than 30 days after its last calculation. It can take a couple of seconds to generate the forecast.

### Effects on the Sol System
While the scenario in running, every body orbiting the Sun is checked against a full gravitational simulation of the Sun and the black hole, in place of normal orbital movement. Changes in orbital paths build up gradually, then start to stretch and sometimes break as the black hole approaches, with the largest changes happening during close passes. Surface temperatures and atmospheres update as distances from the Sun change.

Planets, dwarf planets, asteroids and comets may end on new orbits, often much more eccentric than before, or in retrograde. A body can also escape the system entirely, heading off into interstellar space, or be captured by the black hole and carried away with it. Anything in orbit of a planet or moon, such as fleets or shipyards, will stay with it as the orbit changes.

The effect on Moons is simulated when the black hole is close enough to disturb them. Outer moons go first, and a close pass can strip a planet completely of its moons. A moon torn away from its parent will become an asteroid (400km diameter or less), a dwarf planet (4000 km) or a planet in its own right. Ganymede, Callisto and Titan fall into this latter category.

These ex-Moons then follows the same rules as any other body of their type, following their own path around the Sun, or leaving the system, or being captured by the black hole. Moons that remain with their planet will orbit normally as it follows a new eccentric orbit, or interstellar trajectory.

Trojan asteroids are released from their planet’s Lagrange points once the black hole’s pull on that planet’s orbit becomes significant. They become independent asteroids and drift away over the following months.

### The Tactical Map
The black hole is shown at its true position as a black disc with a bright ring and a horizontal line, representing the accretion disc. It is labelled with its estimated mass range. Clicking the icon centres the map upon it, like any other body. In addition, there are several new lines and orbits that appear on the map

*   **Black Hole Path**: Shown as a purple dashed line, this is the projected path of the black hole based on the current estimate. The path changes as the estimate improves
*   **Unbound Bodies**. A body that is currently unbound from the Sun (and therefore has no orbit) but does not yet a confirmed interstellar trajectory, has a dashed orange tail. This is similar to a fleet tail but of constant length.
*   **Interstellar Trajectory**: This is a grey line, similar in appearance to the line used in an orbital path, but is heading away from a body and has an end. This line is for interstellar trajectories and shows the next 30 years of the body’s path out of the system
*   **Captured Body Orbits**: This purple ellipse shows the orbit of a body that has been captured and is in orbit around the black hole
*   **Predicated Paths**. A gold dotted line shows the predicted paths, or final orbits, of bodies based on forecasted estimates, when switched on in the forecast window

Tails, escape lines and captured orbits follow the normal orbit display settings for each kind of body.

_**Example Scenario**_

_After a close pass, the moons of Jupiter have been stripped away and are on their own courses, Jupiter completed a tight orbit around the black hole, increased in speed to 54 km/s and is now on a course that will take it out of the Sol system._

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/f/f6236475efd0ff311658fe640e6b4ff5320688e8.png)

_Five months later Jupiter and its ex-moons are moving through the inner system. Jupiter will swing past the sun and head into deep space. Ganymede will pass very close to Sol and end up heading in the opposite direction. Callisto, moving at 78 km/s, already completed its own pass of the sun and is also headed for deep space. The black hole is entering the asteroid belt_

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/3/369d2cc9d9714c3400d1054f8bcb9d93343d1581.png)

_Another six months have passed. The black hole has completely disrupted the asteroid belt, while Mars has been pulled toward it, passed close by and is now heading out-system._

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/7/71b649ea76e1fc5ab1c07c7b30e0ee41f385aa06.png)

_Three more months. Earth has been pulled into a more eccentric orbit, passing much closer to the Sun. the tight ellipse around the Sun is the path Neptune will take before its own interstellar journey._

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/0/00db9eeea5435311fce78fd812b869688d1fb1db.png)

_The black hole is heading outward, with its new moon Io, leaving total chaos in its wake._

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/5/5b3a6b4905bc32c4b8940911be706b5f69da5170.png)

_Ten years after the closest point to the Sun, the Black hole continues to cause disruption_

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/9/96a275144a8726fda6dc8106145320dcf0d6fca0.png)

_The updated state of the major bodies ten years after the closest approach._

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/0/027c03a7354fc1f4a4d5263306c6874013eb3a63.png)

### Events
A new Black Hole Flyby event type reports important events occurring as a result of the Black Hole’s progress through the Sol system. These include:

*   Initial detection, with the estimated mass and the expected dates of closest approach.
*   A confident mass estimate, once the mass is known to within 20%.
*   The black hole’s gravity having a measurable effect on a planet’s orbit.
*   Trojan asteroids pulled away from their planet’s Lagrange points.
*   Moons torn away from their planet and the new body type for each (asteroid, dwarf planet, planet)
*   Planets or moons that go into orbit of the black hole after being captured by it’s gravity.
*   If the black holes moves within two AU of a planet or dwarf planet.
*   Planets and dwarf planets that have confirmed interstellar trajectories, including their departure speed
*   The black hole’s closest approach to the Sun.

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/e/ef80cea608a15277f3c28566de389f21cf6bbf7b.png)

The exact order depends on the path. Outer bodies may be affected years before the black hole reaches the inner system.

### Notes for players
*   The scenario affects the Sol system only (for now).
*   The effect on Earth may be considerable. While it can ameliorated by terraforming and/or infrastructure, they are unlikely to prove sufficient for a highly eccentric orbit and definitely not sufficient if the Earth is ejected out of the Sol system. The images shown above depict a lower-impact effect on Earth than average.
*   Colonies elsewhere in Sol face the same risks. Check the forecasted effects before considering colonies on Mars, the Galilean moons or the outer system.
*   Early forecasts are uncertain. Plan for a range of possible outcomes, rather than the central estimate.

**Battle Sites**

[Source: Aurora forum, post 4](https://aurora4x.com/t/version-3-4-0-patch-notes-unreleased/1444/4)

### Overview
Ground forces destroyed in combat now leave wreckage behind. These destroyed units create ‘battle sites’ on the body where they were lost. A battle site works in a similar way to a wreck, holding recoverable minerals and potentially tech data, and can be recovered by a salvage fleet with access to cargo shuttles, using the new Salvage Battle Sites order.

### How Battle Sites are Created
A battle site is created whenever ground units are destroyed on a planet, moon or other body as a result of ground combat, orbital bombardment support or direct fire against ground forces by naval forces. Units lost aboard ships, for example in boarding combat or when troop transport bays are damaged, do not create battle sites.

Each battle site holds up to 10,000 tons of destroyed units. New losses on a body are added to an existing site until it reaches 10,000 tons and then a new site is started. Small skirmishes therefore keep topping up a single site, while a large battle can leave many. A site contains wreckage from every side of the battle, so you can recover minerals from your own lost units as well as those of the enemy.

The number of battle sites on a body is shown in the colony summary on the Economics window. The number of battle sites on a body without a colony will be reported when a geological survey is conducted and will subsequently appear on the System View window.

### What a Battle Site Contains
Each destroyed unit adds 10% to 50% of its class’s mineral cost, the same proportion as ship wrecks.

Unlike ship wrecks, battle sites do not contain intact components. This is because creating a whole new set of transportable ground unit components would be a considerable amount of work for a minor gameplay gain. Instead, the battle site may contain tech data from components and their minerals are already included in the overall amount.

Each destroyed unit has a small chance, based on size, to leave behind tech data. On average there are about 1.8 pieces of tech data per 10,000 tons destroyed, so sites may have none, particularly those from smaller battles, or several. Each item of tech data is worth 1% to 20% of one tech’s development cost, up to 20% for any one tech in a single site. Ground unit classes that lost more tonnage at a particular site are more likely to provide tech data.

Tech data can come from a variety of different technologies used in a destroyed unit:

*   Ground unit components, such as the different types of anti-vehicle weapons, autocannon, bombardment weapons, etc.
*   Unit base type, such as super-heavy vehicle.
*   Armour type, such as heavy vehicle armour.
*   Armour technology, such as composite armour.
*   Capabilities, such as desert warfare.
*   STO weapon tech systems, similar to those from ship wrecks.
*   STO ECCM and tracking speed technologies.

### Salvaging Battle Sites
The new ‘Salvage Battle Sites’ order requires a colony on a body with one or more battle sites as its destination. For the order to be available, the fleet must be able to access the surface, using a cargo shuttle bay in the fleet or via cargo shuttle capacity provided by a colony on the body. This order will not be available if there are hostile ground forces on the body.

The requirements are checked again as the fleet salvages, so if hostile ground forces land the salvage stops.

Once in orbit, the fleet works through the body’s battle sites, smallest first, until none are left. Each site requires the same amount of time as salvaging a wreck of equivalent size. Any tech data recovered from each site is carried by the salvage ship until it can be downloaded at a research facility. Minerals are loaded into freighters in the fleet, or delivered to your colony on the body if there are no freighters or the freighters are full.

Salvage event messages name the site by your colony on the body, or by the body’s name, for example “Battle Site at New Carthage: (8,450 tons)”.

A fleet using the Salvage Nearest Wreck standing order will salvage battle sites in its current system once no ship wrecks are left there, but it will not move to other systems that only have battle sites.

NPRs and certain spoiler races can salvage battle sites in the same way as players.

There is a chance that random battle sites may be found on suitable system bodies in a similar way to finding random wrecks.

**Ringed Gas Giants**

[Source: Aurora forum, post 5](https://aurora4x.com/t/version-3-4-0-patch-notes-unreleased/1444/5)

v3.3 added a random chance for ringed gas giants of about 25%.

For v3.4, this random chance is replaced by the existing Roche limit check. Any moon larger than about 200 km diameter can’t survive within the Roche limit and will generally manifest as a ring, but a bug in the code meant this was rarely applied. Now this is working correctly, it replaces the random check.

The in-game result is fewer large moons in close orbit of gas giants, a slight increase (to about 27%) of ringed gas giants and a more realistic moon generation model.

_This was due to a comment on Discord that made me check it_

**New Tactical Map Graphics**

[Source: Aurora forum, post 6](https://aurora4x.com/t/version-3-4-0-patch-notes-unreleased/1444/6)

### Overview
In v3.4 the tactical map uses a new graphics mode by default. Planets, moons, asteroids, comets and stars are drawn as generated images. Fleets and contacts use shaped icons, such as wedges, diamonds, squares, etc. and retain their movement tail. Some bodies and labels are hidden at different zoom levels to create a clearer picture. In this case, any hidden bodies are summarised beneath their parent. The classic view is still available as an option.

![Exodus002](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/9/9013d8533b47558d66783b5687d7eeb7fc10c80c.png)

### System Bodies
*   Any system body with a radius of 200 km or greater is generated from the same information as the existing images on the system view, environment tab and tactical map sidebar. So the on-map body is a small version of the sidebar image.
*   Bodies of this type will appear larger on the tactical map if you zoom in far enough.
*   Bodies smaller than 200 km radius are drawn as small shaded globes.
*   The small shaded globe image is also used for moons too close to their planet (or planets too close to their star) at the current zoom to show the image clearly.

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/7/72b588cd7ecb590e823756837e439b2f6ef7d279.jpeg)

### Stars
Stars are drawn as discs with a soft glow in their own colour. They are sized and coloured based on their spectral class and temperature.

### Other Tactical Map Locations
*   Jump points are shown with a glow, a bright ring and a black centre. A stabilised jump point has a lit centre, which is red if the viewing race did not stabilise it.
*   Lagrange points are small shaded orbs.
*   Survey locations are a thin ring with a faint fill. Once surveyed they shrink to a small dim dot.
*   Jump points and Lagrange points hidden by a star are counted in the star’s summary (see below).

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/4/442084701c0486876aa279d934ff0083acf665b4.png)

### Fleets, Contacts, Missiles, etc.
Each item on the map has a shaded icon that shows what kind of item it is. The colour is based on TacMapFleetColour from AuroraConfig.xml unless otherwise specified. Moving items point along their course.

*   Moving fleets have a chevron pointing towards their destination, which is always drawn in front of stars and bodies.
*   Fighter and FAC fleets use smaller chevrons with a fainter movement tail.
*   Fleets that could move but are currently stationary have a small upright chevron.
*   Civilian fleets are shown with a hollow square (_TacMapCivilianColour_).
*   Fleets without engines, such as space stations, are displayed as a ring. Civilian stations use the civilian colour.
*   Hostile contacts use a diamond icon (_HostileColour_).
*   Neutral contacts use a solid square (_NeutralColour_).
*   Friendly and Allied use a solid orb (_FriendlyColour/AlliedColour_).
*   Missile salvos have a small triangle pointing along their course, with a faint tail. The colour is based on _TacMapSalvoColour_ or the current diplomatic status for detected salvos.
*   Buoys use a small pyramid, with colour as per missile salvos.
*   Wrecks use a cross (_WreckColour_).
*   Life pods use a small solid orb (_TacMapLifepodColour_).
*   Waypoints use a map pin icon (_TacMapWaypointColour_).

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/d/d7b92580b6fcb526ca2aa55e41519d6a80bce87f.png)

When several items are at the same place, their names are listed beside it, one line each.

*   If the location has its own marker (such as a planet or jump point), or holds more than one kind of item, each line has a small icon matching the larger map icons.
*   Otherwise, such as several stationary fleets in deep space, a single icon at the location stands for all of them.
*   Moving fleets, contacts and salvos always keep their full icon at the location.

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/f/f7a696e6bb60293850bf542ad7a49cedb5d5457c.png)

### Labels, Lists and Hidden Bodies
The map lays out names and lists differently to classic mode, so they overlap much less, especially when zoomed out.

*   Hidden bodies. A moon under its planet’s image, or a body under a star’s disc or name, is hidden. It is counted in a grey summary line under the star or planet name, such as “2 planets, 17 moons, 4 bodies, 1 JP”. Comets and asteroids count as ‘bodies’. If there is no room for the line, the count goes after the name, e.g. “(17m)”.
*   Name priority. Where names would overlap, the more important name is shown: colonies of the viewing race (always shown), then planets, dwarf planets, Lagrange points, moons, comets and asteroids. A moon’s name gives way to its planet’s.
*   Lists. Your colonies are listed first beside their body. Fleets, contacts and other items follow in a list to the right. Fleets with a time required (salvage, stabilising a jump point, unloading etc.) are listed below the location.
*   Hidden locations. Fleets and contacts at a hidden body or point are listed with the star or planet that covers it.
*   Selection. Left-clicking a star selects the star, not a body hidden under it. The right-click menu includes the hidden objects.

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/8/815706d60907b79a23b1380e6ab57cb7657ba2a7.png)

### Changing Modes
*   Tick ‘Classic Mode’ on the Display tab of the tactical map sidebar to go back to the classic graphics. Untick it for the new graphics.
*   Ctrl+P on the tactical map toggles the same checkbox.
*   The setting is saved with each race in the game, like the other display options. New games and existing games both start in the new mode.

**Classic Icons**

[Source: Aurora forum, post 7](https://aurora4x.com/t/version-3-4-0-patch-notes-unreleased/1444/7)

The original icons can be used instead of the new SVG icons.

The AuroraConfig.xml file has a new setting called SvgIcons, within the ToolbarButtonStyle section. Setting this to false will restore the classic icons on the tactical and galactic maps. Setting to true (default) uses the new SVG icons.

This is how the new graphics look with the classic icons

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/5/56ee9eb27fdfdb4e2d198fb59d51e4cccda26f07.png)

**Missile Losses to Point Defence**

[Source: Aurora forum, post 8](https://aurora4x.com/t/version-3-4-0-patch-notes-unreleased/1444/8)

New events are generated when for the attacking race when missiles and decoys are destroyed by point defence. Previously only the defending race received events. This covers beam weapons, STOs, CIWS and anti-missile missiles.

There are two new event types, so players can choose what level they wish to see. These events trigger in any increment in which missiles or their decoys are destroyed.

*   **Salvo Loss Summary:** One event for each target attacked, with the total missiles and decoys destroyed, the number of salvos involved and the missiles remaining.
*   **Salvo Losses:** One event for each salvo, giving the missile type, the launching ship (if known), the salvo ID, the losses and the missiles remaining.

The event text is based on the number of missiles and decoys actually destroyed, rather than the number of hits, so overkill is ignored. Decoys on a missile destroyed in the same round of fire are not included, so any decoy loss count is only for surviving missiles.

The one exception is for CIWS, due to the different mechanics for that system, so decoys destroyed before the parent missile will be counted.

For example, a summary event might read: _“Missiles attacking CA Pegasus: 18 missiles and 30 decoys destroyed by point defence from 5 salvos. 7 missiles remaining”_

**Galactic Map Distances**

[Source: Aurora forum, post 9](https://aurora4x.com/t/version-3-4-0-patch-notes-unreleased/1444/9)

Currently, on the galactic map, when you click on a system you can choose to see the distance from the centre of the selected system to the centre of each system on the map.

For v3.4, there are three sub-options for this distance

*   No Lagrange: You see the distance without accounting for Lagrange Points
*   Current Lagrange: You see the distance using the Lagrange points in their current positions
*   Average Lagrange: You see the distance using the average position of the Lagrange points over a long period.

Current is the default. Average is most useful for checking routes for long-term plans, or cycling orders.

I’ve also fixed a bug in the Galactic Map that sometimes showed distances differently depending on the direction of travel.

**Survey Report**

[Source: Aurora forum, post 10](https://aurora4x.com/t/version-3-4-0-patch-notes-unreleased/1444/10)

In the locations where you can see the rotating GIF images of a system body (Body Info, System View, Environment Tab), there is now an extra button entitled Survey Report. This button brings up a new 1440x900 window for viewing summary information about that body. This is generally fast, although it can take a few seconds for anything orbiting very close to a gas giant.

The various part of the summary are as follows:

1.  A large stationary view of the body that matches the image on the sidebar, or system view. If the body is a moon, the parent body is shown to the rear, with size of the parent image reflecting the distance between the two bodies in-game.

2.  A 2D map of the body, shown as it would appear under the light of Sol, rather than the local star.

3.  An image of the local star.

4.  A size comparison. Depending on the size of the body, this comparison is shown vs one of five background shapes; Jupiter, Earth, the continental United States, the British Isles or the Isle of Man (I needed a 50 km shape) 

5.  The Orbital Path. This shows the length, eccentricity and shape of the orbit, plus distance, temperature and colony cost for perihelion, current position and aphelion. If the body is a moon, the orbit is shown for the parent.

    The life zone is an in-game value in Aurora that is considered during system generation but never previously shown.

6.  Planetary data similar to that in the Body Info panel, including atmosphere and minerals.

Examples:

Here is Mars, in its normal state.

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/6/6592de60e932e24b18a73510d87adf1d76fed19f.jpeg)

This image shows the difference between how this planet appears in the light from the M6-V red dwarf in the main image, vs the ‘real’ colours on the 2D map that would be shown if it orbited Sol.

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/2/27d39ac8ec0d466d487974ed948b1f823113df2f.jpeg)

This is a habitable, ocean moon orbiting 1.3m km from its parent gas giant. Clouds are turned off and it is larger than Earth.

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/6/649df03e49f00042bdb54178203c4c0c766c0a08.jpeg)

Io, with Jupiter in the background. This image includes some tweaks vs v3.3 to make the lava light up the dark side a little.

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/4/4ce0b1005eeaf0a06376c91d0a61cc8239ee3479.jpeg)

Here is the dwarf planet Ceres, shown with the continental US as a size comparison.

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/b/b02ade2a7d6cf8e43e77f5446d9a75604bf4ce44.jpeg)

A small moon orbiting a gas giant with an eccentric orbit, with the British Isle for comparison. Note also the colour difference with the main image lit by the red dwarf vs the 2D map in ‘normal’ light.

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/8/865b9d06e562566d77e17be28a4d52c26f39d3b4.jpeg)

This image of the Martian moon Phobos is the result of using the Copy button, rather than the above which are screenshots. The comparison shape is the Isle of Man.

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/4/485226b784583ffaf3e5fc7ac74f29f5be518694.jpeg)

A super-terrestrial world with a dense atmosphere, orbiting inside the inner edge of the life zone. Clouds are on.

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/6/6405764a9f04580d5121c5dd6a58932a06d4610e.jpeg)

A gas giant, smaller than Jupiter, under the very dim light of a brown dwarf.

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/c/c39df7468eedb838a094578c3b6c9f7d0659fd98.jpeg)

A close-orbiting moon - again note the colour difference of image vs map.

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/e/ec5a6c15654cfeaa461f5a749a61df41bcb6d00f.jpeg)

A small moon orbiting a ringed giant in a bright F9-V system.

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/4/42bdafbba528b3144cdd73bd83ce2f50a448f009.jpeg)

**System Generation Changes**

[Source: Aurora forum, post 11](https://aurora4x.com/t/version-3-4-0-patch-notes-unreleased/1444/11)

### Spin-Orbit Resonance
A planet with an eccentric orbit that would otherwise be tidally locked may settle into a spin-orbit resonance instead.

*   The minimum eccentricity for Resonance is 0.1, with a chance of 50%. The chance rises to 100% at 0.3 or higher.
*   There are different resonance ratios, depending on eccentricity.
*   The length of a day is set by the resonance ratio. For example, a 3:2 planet has a day two-thirds as long as its year.
*   Resonant planets have no axial tilt.
*   Resonant planets are not tidally locked, so they do not receive the tidally locked reductions to the temperature factor for colony cost or to maximum population. Their slow rotation affects tectonic activity in the same way as any other slowly rotating planet.
*   Resonant planets cannot have moons.
*   In the System View, the Tidal Lock column shows the resonance (for example 3:2), and the Body Info sidebar replaces the Tidal Lock row with a Resonance row.
*   Mercury is now in a 3:2 resonance (the real world situation) and is no longer tide-locked.

### Eccentric and Retrograde Moons
Moons may have eccentric or retrograde orbits.

*   Around 1 in 20 moons have a retrograde orbit.
*   Around 1 in 20 moons have an eccentric orbit, with eccentricity between 0.14 and 0.50. Moons in close orbits are never eccentric, while retrograde moons are much more likely to be eccentric.
*   Moons captured during system generation, when a large gas giant disrupts nearby planets, are far more likely to have unusual orbits.
*   The System View shows their eccentricity and their closest and furthest distances from the planet.
*   An eccentric moon’s temperature is still based on its parent planet’s distance from the star.
*   Twenty-four moons in Sol have retrograde orbits. Forty-two have eccentric orbits.

### Interlopers and Captured Bodies
Currently, during system generation about 10% of potential planet orbits are left empty. For v3.4, some of those will now contain an ‘interloper’ or a captured body.

*   An interloper is a planet type that normally belongs in a different zone. Inner zone interlopers use the outer zone generation table, while outer and extreme zone interlopers use the inner zone table. This allows the occasional terrestrial planet in the outer system.
*   A captured body is a dwarf planet (60%) or terrestrial planet (40%) caught by the star. Its orbit will be more eccentric than normal. One in three captured bodies has a retrograde orbit.
*   These changes reduce the percentage of empty orbits from 10% to about 4%.

### Retrograde Orbits
Retrograde moons and planets move around their parent in the opposite direction to other bodies, following the same orbital path and speed. Retrograde bodies are marked with (R) after their name in the System View and in the Body Info sidebar. The projected colony cost table in the System View is aware of the direction of retrograde planets and any moons in orbit.

**Sol System Updates**

[Source: Aurora forum, post 12](https://aurora4x.com/t/version-3-4-0-patch-notes-unreleased/1444/12)

*   Mercury is no longer tidally locked. It is in a 3:2 spin-orbit resonance, rotating three times for every two orbits.
*   24 moons of Jupiter, Saturn, Uranus and Neptune now have retrograde orbits, including Triton, Phoebe and Sinope.
*   42 moons now have their real eccentricities, including Nereid (0.75), Margaret, Sycorax, Setebos and Namaka.
*   Ultima Thule has been renamed Arrokoth, and its orbital data has been corrected.
*   Spelling corrections: Albiorix, Laetitia and Liberatrix.
*   New bodies added:
    *   Sednoids:
        *   2012 VP113
        *   Leleākūhonua
        *   Ammonite (2023 KQ14)
    *   Moons:
        *   Hippocamp, a small moon of Neptune between Larissa and Proteus.
        *   Xiangliu (moon of Gonggong)
        *   Actaea (moon of Salacia)
        *   MK2 (moon of Makemake).
    *   Asteroids visited by spacecraft:
        *   Bennu (OSIRIS-REx)
        *   Ryugu (Hayabusa2)
        *   Didymos (DART impacted its moon Dimorphos)
        *   Dinkinesh (visited by Lucy)
    *   Trojan
        *   Kamoʻoalewa, Earth’s quasi-satellite, will orbit about ten degrees ahead of Earth
    *   Comets:
        *   Churyumov–Gerasimenko (67P)
        *   Hartley 2 (103P)
        *   Bernardinelli–Bernstein (C/2014 UN271)

**Random Threats**

[Source: Aurora forum, post 13](https://aurora4x.com/t/version-3-4-0-patch-notes-unreleased/1444/13)

There is a new game option for v3.4 called ‘Generate Random Threats’

If this is switched on, there is a very rare chance of an unusual threat appearing in newly-generated systems. That is even more unlikely in early systems.

The new threats will follow all the normal rules, but they may have their own in-game abilities, like the Swarm. They may only be a threat in certain situations, or they may be implacably hostile.

I don’t want to provide too many details as this will be an ongoing effort to add variety to this setting, but I will share a picture from which I took some inspiration 

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/0/00e617d75a628413bb39c8bd241c363e3be2388a.jpeg)

**Randomised Spoiler Start Times**

[Source: Aurora forum, post 14](https://aurora4x.com/t/version-3-4-0-patch-notes-unreleased/1444/14)

In game details, you currently set a number of systems that have to be explored by players before a certain type of threat can appear. For example, 30 for Raiders, 60 for Swarm, etc.

For v3.4, that trigger point will only be a general guide, not a hard rule. The game will begin checking at half that number, with a small chance every time a system is discovered that the spoiler will be triggered. By the time the check reaches the original number of systems, the chance will 50%.

The size of increase in the percentage chance will be based on the target number of systems to ensure the 50% chance matches the target number. If the number of systems is changed during the game, the progression will be recalculated.

Here are the chance for a 40 system trigger.

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/0/01e857e710da322c06411782e87d0e2f238c4940.png)

**New Race Pictures**

[Source: Aurora forum, post 15](https://aurora4x.com/t/version-3-4-0-patch-notes-unreleased/1444/15)

Over the years, Aurora has used quite a few images from internet searches, due to my own lack of art skills. There is a readme to the effect of “Tell me if you want me to remove any” and no requests have been forthcoming.

However, I have decided to work my way through all of these and replace them with images from attributable sources, such as the new button icons from [https://game-icons.net/](https://game-icons.net/), or from images I have created myself - so I know their origin.

With that in mind, v3.4 includes a complete set of new race pictures, all generated by me using Midjourney. These all use a consistent art style, lighting and background. I will also replace the race images in the full install once that is also updated to v3.4.

The new images are all PNG, rather than BMP, and the code has been updated accordingly. They are also split into human and alien files within the Races folder, with human images listed as Human001.png, Human002.png, etc. and aliens as Alien001.png, Alien002.png, etc.. The Raiders, Swarm, Precursors and Rakhas all have their own named images.

When you are choosing an image for your own race, you can choose any of the files, including the aliens. When the game generates an alien race, it will only use the files with the Alien###.png format. This will prevent the game assigning human images to alien races. As with the current game, human NPRs use the human image chosen by the player.

Players can continue to use their own images if desired. These will need to be named Alien###.png to be chosen randomly, but any file in the folder, regardless of name and including BMP, can be chosen for your own race. The image proportions have changed slightly to 5:4, so any image should be in those proportions for the best results.

I will be adding a Race Intelligence Report, similar to the new Survey Report, so there will be a large, good quality image for each alien race.

There are currently 120 human images and 112 alien images, but that number will grow over time as I get more experienced with Midjourney. Below are some examples of my early efforts.

### Example Humans (120 images in total)
![Human001](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/b/b1c97f6bef5c14835394f93b86c87e175a68f779.jpeg)

![Human108](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/9/9fde10500f0f8c62b901273540514284270cf251.jpeg)

![Human111](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/6/6e8afe5b8cd9161f0059a4939cde779d0fc87045.jpeg)

![Human102](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/8/86105a92e520762ee776aea746aeed8a832a808e.jpeg)

![Human107](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/9/9d09039c653b795eb7c46f2e940e355ab65ab8d6.jpeg)

![Human097](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/d/df09ad9e8a6287a74c7e8bca526fcdabb45ce9b7.jpeg)

![Human089](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/a/aaf23eb58ec9cf30beb9ea82272979f80e0355fe.jpeg)

![Human092](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/6/6fb66c15bcd8c120e29d6d802a907da8f507f508.jpeg)

![Human117](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/1/1d77be5733d9ae3ccd6c2c979ac45bf12ded1618.jpeg)

![Human095](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/e/e980be0110dba5c9b06701c0800616b72801c2a7.jpeg)

![Human066](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/e/ed9ec91de8b637e336a3723bfa822166a527123b.jpeg)

![Human061](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/0/064f98edf3871eda43429a41814b51e85418a1f7.jpeg)

![Human057](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/4/480b01db04eff39df7d4255b173627a4ae1868db.jpeg)

![Human096](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/c/cdf637a2fb28648296f190ae3fa63f970d2fec4c.jpeg)

![Human053](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/1/1378f2d43d03b08bf7dd054a545895994ee821dc.jpeg)

![Human044](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/0/035c1885e497634dc33c2fc4dac4a06d24a7245c.jpeg)

![Human121](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/8/8991e1aed004cd16c073389c1a1090152329c7f6.jpeg)

### Example Aliens (112 Images in total)
![Alien107](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/a/ae654ac3376b1adec1c943e727beb4a2124014de.jpeg)

![Alien139](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/a/a7a5773b570cb6f0ef3a6f2aa0ae5b843688bccd.jpeg)

![Alien048](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/7/7897b840abce842fbe32c3a9652d29427002d362.jpeg)

![Alien003](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/1/1516bee1d54018720db3cfee0ac4220cd3717ea8.jpeg)

![Alien002](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/c/cc6a633a3d08c7d25633884c6c4801f14a4c38b9.jpeg)

![Alien007](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/5/508f29e8e82e9e0dfd55635e666d6d23950efb76.jpeg)

![Alien069](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/6/6b92d2dc943f9e4413ebfe4b4e9dd8e676eabf92.jpeg)

![Alien105](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/3/39a266470d604fd59e597484391b50e8f10dda82.jpeg)

![Alien133](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/b/bba9390e0a7fa6461aa28176b4beec417e0fc9f1.jpeg)

![Alien126](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/b/bd5d760e261360600f8f2e1eba3a5f7075be38cf.jpeg)

![Alien121](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/f/f0d2f9f209ea37dca2d683b27229af79d617352c.jpeg)

![Alien019](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/a/aba762c34675f3f9a1374176a239061fbd01ae4f.jpeg)

![Alien037](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/6/6aa0f3721e6ca18ee781afd08eeef7769777e582.jpeg)

![Alien102](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/1/17ca410e84614e2b218f5175289fdfc5ac003e6e.jpeg)

![Eldar](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/4/4a94a172b474ccaf159ed1b243378e3f545b1125.jpeg)

**Intelligence Report**

[Source: Aurora forum, post 16](https://aurora4x.com/t/version-3-4-0-patch-notes-unreleased/1444/16)

A new ‘Intel Report’ button on the Intelligence and Foreign Relations window generates a report on the selected Alien Race. This is similar in layout to the Survey Report for system bodies.

The new report shows a large image of the primary specie, ships and station images, diplomatic status, any known biological information, a summary of colonies and population, the best known technology in key areas and the major warship classes. Buttons are available to save or copy the information.

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/9/9d3487494832f0ea4c8e66cbd612ee570eb230ca.jpeg)

If multiple species are known for a single race, they are listed separately. For v3.4, the game also tracks the number of ships and tonnage destroyed in any wars between the viewing race and the alien race, which is shown within the relations section. This second image is produced using the Copy function, rather than being a screenshot.

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/6/6747582030c2afd2ec104eff83f6f9c833d2c2a8.jpeg)

This is still a work in progress and the second images is a mockup (the first is in-game), so the format might change slightly after further play-testing.

**Follow Orders Through Jump Points**

[Source: Aurora forum, post 17](https://aurora4x.com/t/version-3-4-0-patch-notes-unreleased/1444/17)

A fleet with a Follow order will now follow its target fleet or contact through a jump point, instead of the order failing when the target transits, within the following constraints.

*   A fleet can always follow a fleet of its own race through a jump point.
*   A fleet following an alien contact will only follow it through if the parent race observed the contact making the transit.
*   A following fleet will not jump through an unexplored jump point.
*   A fleet with Avoid Danger set will not follow into a system flagged as dangerous. In that case, an event will be generated to that effect.
*   A fleet with Avoid Alien Systems set will not follow into an alien-controlled system. In that case, an event will be generated to that effect.

If the following fleet does choose to follow, the order list changes to a Standard Transit through the jump point, then the original Follow order, including the follow distance, but within the new system.

For an alien contact, the following fleet waits at the jump point in the new system until the target contact is detected by its own sensors, or any other sensor of the parent race, then resumes following. If the target contact is not re-established within a day, the order ends as before.

Fleets with current movement orders for ‘Join Fleet’, ‘Join As Sub-Fleet’ and ‘Join Fleet and Begin Overhaul’ will also follow a target fleet through a jump point, with the same constraints.

Escort fleets with no orders of their own will also follow their anchor fleet through a jump point, under the same restrictions, and resume their escort position on the far side.

**New Ship and Station Pictures**

[Source: Aurora forum, post 18](https://aurora4x.com/t/version-3-4-0-patch-notes-unreleased/1444/18)

As part of my effort to replace existing internet-sourced images, v3.4 includes a complete new set of new ship and station pictures, all generated by me using Midjourney. These all use a consistent art and lighting style. I will replace the ship and station images in the full install once that is also updated to v3.4.

The new images are all PNG with transparent backgrounds and named as Ship001.png, Ship002.png, Station001.png, etc. Some races have their own specific, named images.

Players can continue to use their own ship and station images if desired. These will need to be named Ship###.png to be chosen randomly, but any file in the folder, regardless of name, can be chosen for your own race. The image proportions are 1:1, so any image should be in those proportions for the best results.

For v3.4, images of alien race ships will only be displayed once the viewing race has established an active contact with at least one ship of that alien race.

There are currently 105 ship images and 33 station images, but that number will grow over time as I get more experienced with Midjourney. Below are some examples of my early efforts.

### Example Ships
![Ship001](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/a/a4e46350d0e980395e747f571056d7a313cde7db.png)

![Ship013](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/9/9f09e31f7489c8f3f3ef3ed0bac031f324b97877.png)

![Ship019](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/2/2b5e1cf0f272e9cc8b6bb958a496d1b1addb9975.png)

![Ship023](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/e/e50975d7cec3e600ce9a4d3df4111d304be66815.png)

![Ship047](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/5/5aeeb65ea09dfca78d3b3451f47a8f3abf14af08.png)

![Ship055](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/8/8838a0fc04213e2d264092a47751bc61782c4658.png)

![Ship069](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/d/d62278af8e03747942355a10eb942bdbfefdfb41.png)

![Ship092](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/4/4ada39ad72c2b98f5e3654dd6aa0806598569dda.png)

![Ship104](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/5/5bfe7cc2f781407da674e2d31a05f151c64a2a7d.png)

![Ship108](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/7/75632a8e9fd03db5e08bc5499975b0e2c53228c2.png)

![Ship117](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/c/cb1672154d6b16f914bb8a79cbdf33bd3374d6c1.png)

![Ship061](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/e/e824cd28fa9f7ca7ad49b28890f75529e0c38957.png)

### Example Stations
![Station003](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/5/5c6725ebcd7b58becc020bbe87fb5f95fd8ab42a.png)

![Station006](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/2/2d040fc1a31fee5889660a5f8f4bc5f093d97494.png)

![Station010](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/2/23aa1279e25f5f959955936346ed844544efe01a.png)

![Station017](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/6/62469877454df4fcad836e60291eceab96b4bf5f.png)

![Station024](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/3/31e7b382ef1c24965387c1d3baed3949f2b79a33.png)

![Station016](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/e/e8be4c11f71c7bc81e8eecdd9960ebeff89a1e6f.png)

![Station034](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/1/1e74e427c02c7f335d7640a987420fce956c69f5.png)

![Station030](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/b/baacddd27ff478ad11d92ec98e8aeae4d19af5eb.png)

**New Galactic Map**

[Source: Aurora forum, post 19](https://aurora4x.com/t/version-3-4-0-patch-notes-unreleased/1444/19)

I have completely revamped the graphics for the galactic map. The existing view is still available, but the new version is the default.

As an example, here are the same systems in the classic mode and the new mode.

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/8/81b38bf1f87dfcab9c2576550c2cf19b50342df5.png)

![Map001](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/1/1402888364e824246216392ee3b3c3f397c262d1.png)

Apart from the overall look and feel, the major changes are as follows:

Each system is a ring with its star or stars inside and its name underneath. Each star is drawn in its own colour, while its size depends on spectral class: O, B and A stars are the largest, then F and G, then K, with M dwarfs, brown dwarfs and white dwarfs smallest. Giants and supergiants are drawn larger than main-sequence stars of the same class. A system with companion stars shows up to four, with the companions smaller and grouped around the primary.

Alien flags have been replaced by shading around alien controlled star systems. This will blend together for nearby systems. The viewing race will have shading in any system with an inhabited world, a shipyard, installations other than infrastructure, ground forces or terraforming/orbital mining/fuel harvesting operations. Alien control takes precedence when determining which shading to use.

The system ring itself is blue for friendly controlled, the alien colour for alien-controlled systems, a pale grey-blue for uncontrolled and glowing white for selected.

The system name is bold if the viewing race has an inhabited colony in the system

Shading around the system with a smaller radius than territory shading denotes sectors.

Geological survey progress is shown as a partial gold ring (see Pandora top right above). No geosurvey is shown as a faint ring, such as Lamia or Ianthe. The ring is removed entirely once the system is 100% surveyed.

A system without gravitational survey has a dashed outline, which is filled in as the survey progresses - see Fionn to the middle left. A survey with an incomplete gravitational survey also has a dimmed star.

Various icons around the outside of the system show the content of the system in a clock-face system (see below):

*   1:30, 3:00 and 4:30 show the number of habitable, low colony cost and medium colony cost worlds.
*   A hexagon icon at 3:00 is the number of outstanding ground surveys
*   12:00 shows the number of race ships (blue icon) and alien ship contacts (gold)
*   10:30 shows the number of wrecks
*   9:00 shows a diamond with the number of unexplored jump point.
*   A hollow diamond at 9:00 indicates the system has been flagged for a suspected dormant jump point
*   At 6:00 are the icons for auto-route blocked and military restricted

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/d/d69c54afe0c2b8e105206b6813df81d4533683f9.jpeg)

The number of shipyards is shown in a grey box at 7:30 (see below)

Aether Rifts are shown as a purple background to the system (see below), along with the dashed purple ring.

The rings for maintenance locations, naval headquarters, alien presence and mineral survey flagged remain, but they are narrower and closer together.

Jump point buoys are shown as small dots on the jump lines (see below)

Restricted jump points are shown as a red bar across the jump line.

There is also a new starfield background. As with all the other options above, it can be turned on and off.

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/9/9bf272431ca61acb37dd11f4c24d7455dada0dca.jpeg)

A grid has been added that can be toggled on and off and the ‘snap-to-grid’ code has been improved.

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/2/2f51557608f229c8b4779b3453f93dec63a6a474.jpeg)

Some of the new icons and information will vanish automatically as you zoom out, but you can still use the system icon only option.

The territory shading is more performance heavy than everything else, so it is worth turning off if you are rearranging the map, or dragging large maps around.

Here is a full map screenshot for a larger galactic map. You will need to zoom it in and move around to see it properly.

![GalacticMap2](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/2/2b6459575ab6aac5cdf7cf4ec4055edaeea96a36.png)

This is still under playtest so it might change a little, but I will update the thread with any major changes.

**Grid Size Change**

[Source: Aurora forum, post 20](https://aurora4x.com/t/version-3-4-0-patch-notes-unreleased/1444/20)

I’ve updated the optional ‘snap-to’ grid to have a major distance of 144 pixels and a minor distance of 24 pixels. In v3.3.1 it is 140 and 20.

New systems will be placed the major distance (144 pixels) away from the previous system, while using the grid during the game will snap to the 24 pixel intervals. This is to allow non-square setups for systems arrangement.

When the grid is shown as on, the major distance are shown in flight brighter lines than the minor distances.

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/4/4eb373aaef289313a1250f08f83f601630ed4e41.jpeg)

**Galactic Map - Automated Rearrange**

[Source: Aurora forum, post 21](https://aurora4x.com/t/version-3-4-0-patch-notes-unreleased/1444/21)

It can be tricky to maintain a readable galactic map as it grows larger. Jump links often form loops, and a new connection between distant areas can mean rearranging large parts of the map by hand, which can be quite time-consuming. v3.4 adds a ‘Rearrange Map’ button to the galactic map sidebar.

Rearrange lays out every known system from scratch, aiming for a map that is easy to read rather than one that simply has the fewest possible crossing lines. Systems are placed on the new 144 pixel grid and it works in both the new graphics mode and Classic Mode.

The rearrange process uses an ordered set of priorities (see the list below) to determine the most viable layout. It won’t achieve them all, as that will be impossible in many cases, but it will try to break as few rules as possible and it will give precedence to priorities that are higher in the list.

1.  Avoid running a jump line through another system, or place a system in the middle of a link between two others
2.  Avoid crossing links, and where a crossing can’t be avoided, make it a horizontal line crossing a vertical one, which is more readable than diagonal X shapes
3.  Avoid a single link crossing more than one other link
4.  Keep lines short where possible, but use long ones if required
5.  Prioritise horizontal and vertical lines
6.  Prioritise chains of systems running in straight lines
7.  Try to keep systems controlled by the same alien race in the same area of the map, even if you haven’t found all the links between them yet
8.  Leave some room around frontier systems for future exploration

Below are the results from two of my own campaigns, one with 63 systems and one with 225. The first image in both cases is my original map and the second is after the rearrange function runs. As you can see, the layouts are very different than my ‘by-hand’ versions, but still well laid-out, especially considering the number of systems in the second case.

Note that the rearrange doesn’t move map labels, due to the difficulty of understanding how they relate to system positions, so they will still need to be done by hand afterwards. That is obviously far easier than rearranging systems.

![ExodusOriginal](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/3/33af1da60e00f5b6751ff0c15042a5d5b5107b6b.png)

![ExodusRearrange](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/0/0eb9b8a559881955f8c30be64bad01c92f97c230.png)

![SunsOriginal](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/d/d63d62cb1004562942b1ce75b8706b7b2e96a565.png)

![SunsRearrange](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/c/c46b868c8ee6cc907dfcd5705d6acd9cf879fa1f.png)

This is a complex process, so it can take some time to execute. For the above maps, running in debug mode on my three year old PC, it took 35 and 150 seconds respectively. A progress bar popups during the rearrange so you can see how long it will take.

Nothing is saved automatically. If you don’t like the result, the normal Undo button restores your previous layout. Click the save button on the Galactic Map to keep the new one.

Rearrange won’t necessarily produce the layout you would create by hand, but it should produce a clean, readable map that you can tweak as required.

**Class Templates: Export, Import and Redesign**

[Source: Aurora forum, post 22](https://aurora4x.com/t/version-3-4-0-patch-notes-unreleased/1444/22)

Class Templates have been improved significantly for v3.4, starting with bug fixes for a few known issues. They can now be moved between databases via export and import of XML files and there is new ‘redesign’ code that attempts to create a lower tech version of a template if the full tech is not available.

### Export and Import
Class templates can now be exported to and imported from XML files. This makes it easy to move designs between games and databases, or to share them with other players.

*   The Class Templates tab of the Class Design window has two new buttons, Export and Import.
*   Export saves the selected template, or every template under a selected hull type, to an XML file. By default the file goes in a Templates folder within the installation directory.
*   Import converts an external XML file into a class template. Multiple files can be selected to import several templates at once. If there are any problems with the import, a short popup report will explain why.
*   An imported template is matched to an existing hull type by name. If there is no match, a new hull type is created.
*   Templates record the Aurora version they were created in. Only files from the same version, or a subsequent version without a database change, can be imported
*   A template that relies on a standard component not present in your database is skipped, and the import report lists what was skipped and why.
*   Class templates are shared by every game in the database, so templates you import or create are available in all your games.

### Creating Classes from Templates
When you create a class from a template, you can choose to research the template’s tech. This gives an exact copy of the original design and adds all the necessary background tech to your race. In normal play, this requires enough starting tech points to cover the research. If there are insufficient tech points, creating the class with the research option will be rejected unless SM mode is active.

If you create a class without selecting research, Aurora will fit the template to the tech your race has, rather than producing a weaker copy with the same layout. Each component is designed using your best available tech, with the template’s sizes and settings. Where tech is lower than in the template, the following changes are made.

*   Engines maintain their size and boost, so the speed of the class depends on your engine tech.
*   If the template includes weapons that require power and the lower tech reactor of the same size is insufficient, or even too large in some cases with inferior capacitor tech, the reactor is increased or decreased in size to match the power required.
*   Each direct fire control keeps the role it had in the template. A fire control designed for turrets must track as fast as its turret, while those intended for hull-mounted weapons must track as fast as the ship. A fire control is redesigned if the tracking speed with current tech is too slow for the role. If a turret tracks faster than 4x racial tracking speed, the turret is redesigned to match the fire control.
*   If the redesigned class is too large or too small, compared to the template, weapons and shields are added or removed one at a time, spread across the weapon types, to bring the class as close as possible to the template’s original size.
*   Any space left over goes to fuel storage.

Before the class is created, a preview window shows the class summary, the template’s size and speed compared with the fitted class, and any components that were changed or left out. You can then create the class or cancel.

If your race already has a component identical to one used in the new class, it is used instead of creating a copy. A designed component keeps the template’s original name only if it uses exactly the template’s tech; otherwise it receives the normal automatic name and can be renamed by the player.

### Bug Fixes
*   Classes created from templates are now classified correctly in terms of hull group. Previously they could appear as Light Naval until the design was updated.
*   Beam weapons in templates keep their exact capacitor recharge rate. Previously a laser with capacitor 3.5 could be recreated with capacitor 4.
*   A standard component in a template is no longer researched automatically when research is not selected.
*   Component templates now save their fire control range and speed modifiers and their special function. Previously these reverted to defaults when the game was reloaded.

### Example
This is the template of a Royal Sovereign class battleship from my ‘Suns Never Set’ campaign.

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/3/375b75c2e6f0b2888c46ae7b0817d816d05e74e3.png)

This is the redesign popup if the Exodus Directorate in the Exodus campaign tries to use the template without the necessary technology. The second screenshot shows the rest of the redesign details.

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/2/248eb20d02df5558c45d653b2b2fc16e43b17cca.png)

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/c/c490cf1a7fbf9de43de6aacb84396ef5543ea0be.png)

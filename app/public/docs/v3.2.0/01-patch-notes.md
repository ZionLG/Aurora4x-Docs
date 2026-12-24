**v3.2.0 Bug Fixes**

[Source: Aurora forum, post 1](https://aurora4x.com/t/aurora-v3-2-0-patch-notes-november-5th-2026/1302/1)

_**Warning** - v3.2 has a rare bug that causes an error on system generation. I will put out a fix this week. Until then, save before generating a system and close the game without saving if there are any bug popups._

*   Fighter Factories renamed to Light Naval Factories on the Race Creation Window.
*   Fighter Factories renamed to Light Naval Factories in the worker breakdown on the summary tab of the Economics window.
*   Fixed three tooltips on the Game Details window.
*   Added a ‘game saved’ event with the local time (not game time) when you save the game.
*   Prevented new naval shipyards from being added as installations as well as shipyards
*   Increased the width of the dominant terrain field on the Environment tab of the Economics window.
*   Fixed a couple of problems with naming themes for ground unit formation templates.
*   Added Grav and Geo prefixes to the duplicate ‘survey ship’ designations when assigning a class function.
*   Prevented the ‘Remove Unused Hull Types’ option from removing the ‘Unknown’ hull type. This causes a sequence of bugs starting with #1954 and #1943 if an alien ship is detected and the hull type is missing.

**v3.2.0 Minor Changes**

[Source: Aurora forum, post 1](https://aurora4x.com/t/aurora-v3-2-0-patch-notes-november-5th-2026/1302/1)

*   Added the concept of ‘debris fields’, which are an extension of random wrecks. These are rare and include significantly more wrecks gathered closer together.

**v3.2.0 Database Changes**

[Source: Aurora forum, post 1](https://aurora4x.com/t/aurora-v3-2-0-patch-notes-november-5th-2026/1302/1)

*   DIM EventType: Added new row. 382, “Game Saved”, 0, 0, 0, 0, 0, 0
*   DIM\_PlanetaryInstallation: Changed Worker Description field to “Light Naval Factory Workers” for PlanetaryInstallationID 35.

**v3.3.1 Bug Fixes**

[Source: Aurora forum, post 1](https://aurora4x.com/t/aurora-v3-3-1-patch-notes-november-14th-2026/1386/1)

*   Corrected the display of Earth when hydro extent drops. This bug doesn’t affect any other planets.
*   Fixed a liquid hydrosphere at hydro extent 0 allowing clouds.
*   Fixed a potential cause for a #3418 error, involving damage or destroyed civilian ships that were carrying out a contract.
*   Fixed #3551 error when creating a deep space population at a gas giant.
*   Fixed #3858 error involving NPR carrier/fighter management.
*   Fixed #2291 caused by capturing a ship that previously rescued your life pods.
*   Fixed a bug that preventing the creation of a system body image after selecting a star.
*   Prevented shield tech being gained from xenoarchaeology research in a “No Shields” game.
*   Fixed an error with Copy Admin that resulted in the wrong bonuses being copied.
*   Fixed error popups when switching class on the shipyard window on the ‘refit from’ dropdown when there is no class to ‘refit to’.
*   Fixed a #1419 error when creating a new game. Any game with this error should be deleted and recreated.
*   Fixed error when SM password and confirm password don’t match.
*   Fixed error when regenerating minerals for an entire system.
*   Fixed error with fortifying ground units in a formation with zero units in an element
*   Prevented error cascade when closing Known Systems window without using Cancel.
*   Fixed a few errors related to shipyards being shown in the ship list in the Fleet Window
*   Ruin-only research projects now prevented from being queued, as well as Created.
*   Prevented in-use commander ranks from being deleted.
*   Removed references to ancient artifacts as a trade good.

**v3.3.1 Minor Changes**

[Source: Aurora forum, post 1](https://aurora4x.com/t/aurora-v3-3-1-patch-notes-november-14th-2026/1386/1)

*   Standing orders take account of the ‘Assume Jump Capable’ checkbox.
*   Changed body graphics to be on by default.

**Terraforming and Dominant Terrain**

[Source: Aurora forum, post 3](https://aurora4x.com/t/aurora-v3-3-1-patch-notes-november-14th-2026/1386/3)

In v3.3, a planet keeps its current terrain during terraforming if environmental conditions still allow it. However, some terrains have ‘wide’ requirement to offer more alternatives to worlds with eccentric orbits. When a planet with one of those ‘wide’ terrains is terraformed, it can fall into a trap that prevents more realistic terrains. For example, a tectonically active world can stay as Pyroclastic Fields or Volcanic Plains, even after it becomes Earth-like.

For v3.3.1, each time a terraforming update makes a new terrain possible, the game re-rolls the dominant terrain. The current terrain is one of the options, so it may stay the same. This updated choice will only be applicable to terrains that are valid for the whole orbit, to avoid a planet on an eccentric orbit being assigned a terrain that will just force a new update later in the orbit.

This means a few more terrain changes are likely during terraforming, but by the end of the process, the terrain is more likely to be one of the terrain types possible for a newly generated planet with the same conditions, instead of being more dependent on conditions when terraforming began.

Planets that aren’t being terraformed behave exactly as now, including terrain changes caused by eccentric orbits.

Planets keep their basic geology - for example, a mountain world stays in the mountain group of terrains.

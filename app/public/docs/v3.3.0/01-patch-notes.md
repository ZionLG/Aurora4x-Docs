**v3.3.0 Bug Fixes**

[Source: Aurora forum, post 1](https://aurora4x.com/t/aurora-v3-3-0-patch-notes-november-10th-2026/1335/1)

*   Fixed a rare but serious error cascade starting with #1562, caused by an attempt to generate a debris field. If you get this error, close and don’t save.
*   Fixed problem with future colony costs for moons not displaying on the System View.
*   Disassembling ‘Cryogenic Transport - Conventional’ will no longer produce RP for the TN ‘Cryogenic Transport’ tech.
*   The class summary is now updated after using Select Name on the Class Design window.
*   The tooltip for the Lost Colonies option will now appear if the mouse moves over the option text.
*   Fixed tooltip text for NPR Max Start Systems (0 = Unlimited), Pre-Industrial NPR % and  
    Industrial NPR % on the Game window.
*   Fixed an error caused by the Earth disaster scenarios that update the orbit of Earth
*   Fixed the Boronide cost of Fuel Storage - Small
*   Fixed an error regarding the consumption of artifacts for research
*   Fixed the search refresh after changing race on the Commanders window.
*   Research prototypes appear in the Engineering projects list.
*   Fixed a few display errors in the research description text.
*   Fixed a bug with the standing order for jump point stabilisation ignoring ‘exclude alien controlled systems’.
*   Fixed a bug caused by merging tug fleets (via join fleet orders or manual drag and drop).
*   The contracts code will now take account of player ships having jump drives when checking routes.
*   Fixed an error with maintenance stockpile warnings.
*   Fixed an error with standing orders not checking manufacturing efficiency for overhauls.
*   Fixed #3858 error, caused by a problem with AI fighters finding the correct mothership.
*   Remove Fighter Pod Bay research category

**v3.3.0 Minor Changes**

[Source: Aurora forum, post 1](https://aurora4x.com/t/aurora-v3-3-0-patch-notes-november-10th-2026/1335/1)

*   Commander Automated Assignment defaults to on.
*   Changed various ground force tech system names to have Capability at the start, such as Capability - High Gravity or Capability - Boarding Combat

**v3.3.0 Database Changes for Manual Update**

[Source: Aurora forum, post 1](https://aurora4x.com/t/aurora-v3-3-0-patch-notes-november-10th-2026/1335/1)

_For this option, don’t replace AuroraDB. Instead, make the following changes to your existing v3.2 AuroraDB._

*   In FCT\_Techsystem, change the DevelopCost to 1000 for TechSystemID 43532, 43533 and 78588
*   In FCT\_ShipDesignComponents, change the Boronide to 0.25 for SDComponentID 26266
*   In DIM\_ResearchCategories, remove the entire row for CategoryID 49 (Fighter Pod Bays)
*   There is no need to make the tech name changes as that is purely cosmetic and will be picked up when you use a new database in the future.

**Change to 64-bit**

[Source: Aurora forum, post 3](https://aurora4x.com/t/aurora-v3-3-0-patch-notes-november-10th-2026/1335/3)

Aurora has always been released as a 32-bit program. For v3.3, I am moving to 64-bit. It shouldn’t be noticeable, but I am flagging it here in case anything problems pop up that could be caused by this change.

**System Body Visuals**

[Source: Aurora forum, post 4](https://aurora4x.com/t/aurora-v3-3-0-patch-notes-november-10th-2026/1335/4)

[Full post: System Body Visuals](https://aurora4x.com/t/system-body-visuals/1371)

_This would normally go in the v3.3 Patch thread, but as it might generate some comments, I thought a stand-alone thread would be better._

For v3.3, system bodies will have an associated rotating visual. This is optionally displayed on the System View, the sidebar of the Tactical Map and the Environment tab of the Economics windows. This visual is generated from the in-game data for that body, so no two planets look exactly alike. Each planet’s appearance will change as its environment changes. Here are examples of the various window views, although in the game the images are slowly rotating

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/d/de8a95105c458ce049d829d362c958268b5ebd82.png)

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/b/b299c49b88904688cc046dbb4f313217de2b9854.png)

![image](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/2/22c85592adee0fab90ee255ed7d562206159cae6.png)

The images (except for a few Sol bodies) are procedurally generated, based on the current geophysical and environmental data available for each body, including planets, moons, asteroids, comets and stars. The detailed section below explains how each layer involved in generating the visuals is brought together.

These visuals can be saved as a PNG file, a 256x256 GIF that cycles a complete planetary rotation, a 375x375 MP4 video (which is the same size as the Economics window image) that plays a single rotation or a 690x690 MP4, which is designed as a max width Discourse video.

Videos are smaller in terms of file size for the same size image, and use more frames to match the in-game rotation speed (which is slower than in the GIFs), but take longer to render. You also need the inbuilt Windows video capability to use that option.

Here are examples of all formats, using Cerix Prime, a terraformed planet in my current game with an orange KO-IV star.

![Cerix](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/9/96953eb37141cc2d966203c2492a414d64303435.png)

![Cerrix](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/7/78e61c777f57c11dd00e29c5f5a51c28913392c6.gif)

[Video](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/2/25b9e2b1953267f3bf53b2a3fe9d0361df281d0b.mp4)

[Video](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/6/6d4e7d4982a6f5a4dc9d97518be448f39f6018ce.mp4)

### Visual Generation
### Topography
The base layer for every system body (except gas giants) is its topography; the continents and ocean basins, mountain ranges, valleys, craters and so on. This topography never changes. Everything else, such as dominant terrain, hydrosphere or atmosphere, is a layer created on top of the topography, based on the current environmental data. This will change as the environment changes, due to eccentric orbits or terraforming.

The topography generation takes into account the ‘base terrain’ of a planet, which is part of the existing planetary terrain table

*   Normal worlds have broad continents with mountain belts, usually in the interiors, occasionally along the coasts.
*   Mountain worlds have much stronger, more extensive ranges.
*   Rift valley worlds have long, deep canyon systems, similar to Valles Marineris on Mars.
*   Height differences are more exaggerated than reality, in the same way as relief maps on Earth, as otherwise mountains would be invisible at planetary scales. This is mainly done by shadowing, so they are not visible on the edge as planets rotate.

![Mountain_2_1](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/6/624ae937d72122348757a6438a6010ccb06d58dc.gif) ![Forested_Mountain_1](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/4/4cbc0abf503283526ac981ee14a9b17af07736a0.gif)

![Rift_Valleys_hot](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/e/e88d104524a8a1fe6de653157a520953f47f585d.gif)![Cinder_Highlands_haze_off](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/d/dbf13a0ae878d0b9825b7152b9abe21c58b55ee9.gif)

Asteroids, small moons and comets are irregular 3D shapes rather than spheres. The smaller the body, the ‘lumpier’ it is. A few asteroids are elongated “potato” shapes like Vesta.

![Asteroid02](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/9/90d88dbeb328c2460deb831cf57c0b2e751f3923.gif)![Asteroid04](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/8/810db787357bb8a133b8a7f286c0a218b28f2e77.gif)

![Asteroid03](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/2/2e67d1de56305db74dcd824d95a48da8360ed351.gif)![Comet](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/e/ea4e42e00fbbf5ae90e0eca188bedeff9eadd840.gif)

### Environmental Layers
Environment layers are recalculated from the current system body data whenever the system body visual is drawn, so they may change over time.

*   **Surface Temperature**  
    Unlike the single temperature value used for colony cost calculations, the surface temperature for visual purposes is assumed to vary at different latitudes - warmer at the equator but colder at the poles and on higher ground. Denser atmospheres and more extensive hydrospheres reduce that temperature differential, in the same way as atmospheric dampening. This distribution of different temperatures affects where snow or sea ice is formed and various climate zones on land. A planet with an eccentric orbit will gain and lose ice as it moves between aphelion and perihelion.

    ![Planet08](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/d/d08446bf03bb5e6861784ca74a3e14a1571c6e6d.gif)![Planet02](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/4/42b582a20714126dff82a224acdd7ce03bae30b4.gif)

*   **Hydrosphere Extent**  
    The hydrosphere extent is used to determine sea level. The oceans fill the lowest parts of the fixed landscape, so if you add water onto a planet, the seas rise into the existing basins. The topography remains the same and the land area shrinks as the coastlines move inland. This will happen in reverse if water is removed.

*   **Hydrosphere Type**  
    If the hydrosphere type is an ice sheet, that percentage of the surface is drawn as ice, favouring the poles and low ground. If the water is liquid, sea ice forms where the local temperature is cold enough. Aurora uses -28C as the freezing point of the oceans (salty water), so even a fairly cold world will maintain open water near the equator.

*   **Dominant Terrain**  
    This sets the general appearance of the land area on the planet. Jungles are very green, while deserts are dry and sand-coloured. Forests and grassland-type terrains show vegetation, which can appear on worlds where the oceans have frozen, if the terrain type allows; Alpine Forests or Taiga for example. Tundra and ice fields look cold. Volcanic terrains show dark rock and lava. The more exotic terrains have their own colours, such as yellow for the sulphur-related terrains, or reddish-browns for tholins, etc.

    ![Methane_Frost_Plains](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/0/0637c7c87447b56bf04b7648f8ee510d08ba71e3.gif)![Sulphur_Forest](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/d/d0d3856578ca722522389ec9ec24a38042f40d58.gif)

    ![Lava_Fields_haze_off](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/8/8e8859d41201e86fd6778d3444c9e63a96903e82.gif) ![Brimstone_Plains](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/7/76099e4ca334af63d140ef259a3aeed501c46b3c.gif)

    ![Hydrocarbon_Forest](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/5/5dc9ec3470b1e7bee91f47eb491d06a816dc18bf.gif)![Pale_Forest](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/8/8e8324120f595e059c00dfa154ef9af3372a0e4a.gif)

*   **Atmosphere**  
    The atmospheric pressure determines how hazy the planet looks, while the gases set the colour of the haze. Thick atmospheres, like Venusian worlds, can hide the surface entirely, while worlds with liquid water show cloud formations. If there is dust in the atmosphere, a tan-coloured haze appears, with the density depending on the amount of dust. There is an option to remove haze from the atmosphere, so the surface can be seen clearly. Here is Earth with 0, 3000 and 10,000 dust level (without a temperature change)

    ![Earth_dust_0_G2](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/6/6d8470138d7c23a4c645a0742267d742c8955e2a.gif) ![Earth_dust_3000](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/e/e58c7247c6b0b6ef64d574b12353d7cbb45a5358.gif)

    ![Earth_dust_10000](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/9/983c6ac36555ea38b92ca3ae8113df47e0e80302.gif)

*   **Volcanic Activity**  
    Very active worlds show lava flows.

    ![Cinnabar_Wastes](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/1/16145d751eedabda28fdebae729ddebeb2878bca.gif)

### Other Factors
The following factors also influence the appearance of planets:

*   **Star Colour**  
    The planet is lit by the colour of its star, so a world orbiting a red dwarf will look different to the same world orbiting a white star. Here is Earth shown with the light from Sol vs the light from an M8 red dwarf.

    ![Earth](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/d/d6632fc0791120a8ff3cd931c22df963aae55159.gif) ![Earth_M8_light](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/a/a414546b2344055b08dde077a069ebeb70162e52.gif)

*   **Axial Tilt**  
    The planet’s axis is based on its axial tilt. Earth for example has an axial tilt of 23 degrees. Bodies with a tilt above 90 degrees will rotate in the opposite direction

*   **Tidal Lock**  
    Tidally locked bodies still rotate in the display, but their hot and cold sides are fixed to the surface.

    ![Tidelocked](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/9/9aab0cf2afcdcc26860321b5adde61137a0896a2.gif)![Tidelocked02](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/9/9606225c063fa27d174ddd30c916676e4f7c15be.gif)

### Terraforming Example
This is Alpha Centauri-A IV, a world with a thin nitrogen atmosphere, a temperature of -100C and some frozen ammonia on the surface. The dominant terrain is Ammonia Frost Fields. The second screenshots is after the nitrogen is increased to 0.4 atm and 0.2 atm of Aestusium is added, taking the temperature to -60C and changing the terrain to Cold Desert.

![AC01](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/e/eada06f22ddd22f9ada7352c68af26683a9d52eb.gif) ![AC02](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/3/3f8a3fa2bae220c3daa0058a45c07efe45765ca1.gif)

Sufficient water vapour is added to increase the hydro extent to 25%, which forms into an ice cap (in the 3rd image) due to the temperature. Another 0.2 Aestusium is added for the fourth image, raising the temperature to -10C. Because there is liquid water, there is also some sea ice and snowfall.

![AC03](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/a/adee189960022c75774c20342ff7a7b89bfe4ed3.gif) ![AC06](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/8/8e791d684713060541d670be23b44aff82f183fd.gif)

Next, the ammonia is removed and oxygen added, with a further 10% hydro extent. The dominant terrain changes to Steppe and the temperature is around 10C. Finally, for the last image, the Aestusium is increased to 0.55 atm and the hydro extent to 60%. The surface temperature is 20C

![AC07](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/c/c742687d9f7eb61792b41bb49095675281281792.gif) ![AC08](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/1/18c33676f18b64b6785642dc0b3af4b8c9b5b420.gif)

### Gas Giants
Gas giants and superjovians have no surface, so their visuals are built from cloud bands instead. Their appearance depends primarily on temperature, which determines the type of clouds that can form.

*   **Ice Giants**  
    These are similar in size to Uranus or Neptune, with a diameter under 64,000 km and colder than 90K. Their colours are from cyan to deep blue, with faint banding. Their atmospheres are mostly hydrogen and helium, but a few percent of methane absorbs red light and gives them their colour. The coldest are shown in the deepest blue. As with all bodies, their colour will vary when seen under the light of different stars.

    ![Ice_giant_2](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/e/ef42eb812bd1b85bd6c47fe8822d87612335867d.gif) ![Ice_giant_1](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/2/21539ec746c4e132b306a7d2e6ba12b682c77506.gif)

*   **Jovian**  
    These exist between below 150K and have cream and tan ammonia cloud bands with strong contrast, like Jupiter. The shade of tan varies from planet to planet.

    ![Jovian_1](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/1/1ca497e95ee9fb9691d6dc383559ab0452a5df69.gif)

*   **Water Clouds**  
    These worlds sit between Jupiter-like giants and hot, cloudless giants, with a temperature range between 150K and 350K. Gas giants in this class are too warm to form ammonia clouds. Instead, their clouds are made of water ice. They are the brightest gas giants, with some close to pure white, although that would only be visible with the right star type. In the Sol system, this type of giant would be roughly in the zone between Earth and Mars.

    ![Water_clouds_1](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/1/1999f4133968fd2403a80855b18afc53fa616fd1.gif) ![Water_clouds_2](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/9/9151de60305ded5edfc5c4d034500287558e0285.gif)

*   **Cloudless Azure**  
    This type of giant is too hot for water clouds, yet too cool for the metal clouds of hot Jupiters (see below). They exist in the inner regions of a planetary system, with temperatures between 350K and 900K - roughly where Mercury is in the Sol system. As they are too hot for clouds, they have a clear blue atmosphere. Since most stars are red dwarfs, azure giants will often appear dark slate grey rather than blue.

    ![Cloudless_1](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/0/09bb0ed704b3e0a72a76cc3cc97f570348e7be85.gif) ![Cloudless_2](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/a/a083c2b4d60b989a6bec5c02c081cd4d2c748df1.gif)

*   **Hot Jupiters**  
    Above 900K, carbon monoxide becomes the dominant carbon-carrying molecule rather than methane. The abundance of alkali metals such as sodium also increases substantially. These metals absorb visible light very strongly, which makes hot Jupiters the darkest planets of all. These are very rare and orbit so close that they’re almost always tidally locked.

    ![Hot_Jupiter_2](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/5/5f16e048c856d909ab9ef18aba52516f461ca9d6.gif)

Because the gas giant classification is derived from temperature, a gas giant on an eccentric orbit will change appearance if its temperature moves to a different band. Each gas giant also has its own permanent and unique features:

*   **Bands**  
    Each planet has its own number of bands, spacing and pattern, with turbulent, wavy edges. Ice giants have faint bands and Jovian giants the strongest.

*   **Great Storms**  
    Almost half of all gas giants have one large storm. On Jovian giants it is red-brown, like Jupiter’s Great Red Spot. On ice giants it is a dark spot in a deeper shade of the planet’s own colour, like Neptune’s Great Dark Spot. On the hotter classes it is white, pale blue or orange-brown.

*   **Small Storms**  
    Every gas giant has several small oval storms, mostly paler than their surroundings, plus streaks running along the bands that make the rotation visible, even for gas giants with minimal colour or banding.

*   **Rings**  
    About a quarter of gas giants have rings, although less for those closer to their star. These are shown as a pale tan ring system with its own pattern of bands and gaps. The rings tilt with the planet’s axis, and the planet casts a shadow across them.

    ![Saturn](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/8/8516572927dd5317bd8b56d1bf44c019ad883db8.gif)

### Stars
Stars have their own generated images, based on their spectral class, size class and temperature. As with planets, each star always looks the same every time it’s shown. The main characteristics of stars are as follows:

*   **Colour and surface**  
    Star colour is based on temperature, from the blue-white of O and B stars, through the white of A stars and the yellow-white of F and G stars, to the orange of K stars and the orange-red of M stars. Every star darkens and reddens towards its edge and has a soft glow around it. Cooler stars have a fine mottled surface from convection. Hot stars are much smoother.

    ![A3_V](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/0/0c4fcd53d549e15809c9d8ec6a11cac8d909e31e.gif) ![G4_V](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/1/155d7dc11b285c00b5b4dc289231fa66cd300f46.gif)

*   **Sunspots (Star spots?)**  
    Sun-like G and K stars, and cooler F stars, have sunspots in two belts either side of the equator, as on our Sun. Some stars are much more active than others. Red dwarfs have larger spots that can appear at any latitude, and vary far more from star to star, from almost spotless to heavily blotched. On the coolest red dwarfs the spots are only slightly darker than the surrounding surface, as observed in real stars.

    ![K4_V](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/6/68a356e78f1ec155532be8728eabd92f0a429b7a.gif)![M4_V](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/8/8cfd51c46bc19f0759d7078c71668bb48c71cddd.gif)

*   **Giants and Supergiants**  
    Giants and supergiants have very low surface gravity, so their surfaces are dominated by a handful of enormous convection cells rather than millions of small ones. Each cell can cover a quarter of the star’s width. Supergiants also have a lumpy, irregular outline. Hot supergiants show the same structure more faintly.

*   **Unusual Stars**  
    White dwarfs appear as a small, intense disc inside a large glow. Brown dwarfs look more like gas giants than stars, with cloud bands. L dwarfs glow a dull red, T dwarfs are magenta, and the coldest Y dwarfs are a dark purple-brown. Black holes show a black shadow edged by a thin bright ring, with a tilted disc of glowing gas around them.

    ![White_dwarf_D4](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/1/12bda301f5f3696f6d2cc3320acf6d7430b2cae5.gif) ![Black_hole](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/6/617d105ddfdd43546f46da16ef2d17e8973cc06e.gif)

*   **Animation**  
    Most stars rotate, like planets. However, the cooler giants and supergiants (G, K, M) rotate extremely slowly, so they don’t rotate in-game. Instead, their convection cells slowly shift and change, giving a boiling effect. Black holes swirl their accretion disc.

*   **Starlight**  
    Planets and moons are lit by the colour of their parent star. Worlds orbiting K and M stars have a warm orange cast, and worlds around A and B stars have a cooler blue-white tint.

### Sol System
Mercury, Venus, Earth, the Moon, Mars, the gas giants and the Galilean moons use real surface maps, although for Venus you will need to turn off atmospheric haze to see it. These are from Solar System Scope ([solarsystemscope.com](http://solarsystemscope.com)), based on NASA data. Water, ice and atmosphere still respond to changes, so seas will appear on a terraformed Mars.

Here is Venus with and without haze, Mars and a terraformed Io.

![Venus](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/0/0ef059993075eb479d89c09f8458406599c536a3.gif)![Venus02](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/e/e83b228256bc4a617dec005f92c8fc302cf61b59.gif)

![Mars](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/1/1935d1eab77d1d97e6208e98f81ec34caaeb77ba.gif)![Io](https://canada1.discourse-cdn.com/flex011/uploads/aurora4x/original/2X/4/40a4ccab24ffb15cb57795bf2f4744f670e48fa6.gif)

_I am still testing these changes and tweaking the results but everything in this post is already part of the v3.3 code. There are no database changes required for now, although I may add some fields to save the status of checkboxes. There will also be an extra folder in the install directory to hold the Sol system planet images._

// ACI CP-1 Concrete Field Testing Technician – Complete Question Bank
const ACI_DATA = {
  topics: {
    C172:  { name: 'ASTM C172 – Sampling Fresh Concrete',      color: '#3B82F6', bg: '#EFF6FF', abbr: 'C172'  },
    C143:  { name: 'ASTM C143 – Slump Test',                   color: '#10B981', bg: '#ECFDF5', abbr: 'C143'  },
    C1064: { name: 'ASTM C1064 – Temperature',                 color: '#F59E0B', bg: '#FFFBEB', abbr: 'C1064' },
    C138:  { name: 'ASTM C138 – Unit Weight & Yield',          color: '#EF4444', bg: '#FEF2F2', abbr: 'C138'  },
    C231:  { name: 'ASTM C231 – Pressure Air Content',         color: '#8B5CF6', bg: '#F5F3FF', abbr: 'C231'  },
    C173:  { name: 'ASTM C173 – Volumetric Air Content',       color: '#EC4899', bg: '#FDF2F8', abbr: 'C173'  },
    C31:   { name: 'ASTM C31 – Making & Curing Cylinders',     color: '#14B8A6', bg: '#F0FDFA', abbr: 'C31'   },
    CALC:  { name: 'Math & Calculations',                      color: '#F97316', bg: '#FFF7ED', abbr: 'CALC'  },
    EQUIP: { name: 'Equipment Identification',                 color: '#6366F1', bg: '#EEF2FF', abbr: 'EQUIP' },
    EXAM:  { name: 'Exam Tips & Scenarios',                    color: '#84CC16', bg: '#F7FEE7', abbr: 'EXAM'  }
  },

  // ─────────────────────────────────────────────────────────────────────────
  // FLASHCARDS
  // ─────────────────────────────────────────────────────────────────────────
  flashcards: [
    // ── ASTM C172 ──────────────────────────────────────────────────────────
    {
      id:'FC-C172-01', topic:'C172',
      question:'What is the maximum time allowed between obtaining the first and final portions of a composite sample?',
      answer:'5 minutes',
      explanation:'All portions of a composite sample must be collected within 5 minutes to ensure every portion represents the same batch and quality of concrete.',
      astmRef:'ASTM C172 §6.3',
      memoryTrick:'"5-minute grab window" – faster than a coffee break, get all portions done!'
    },
    {
      id:'FC-C172-02', topic:'C172',
      question:'No samples shall be taken before what percentage of the load has been discharged?',
      answer:'10%',
      explanation:'The first 10 % of discharge may contain non-representative concrete (excess mortar, improper mixing). Wait until at least 10 % has discharged.',
      astmRef:'ASTM C172 §6.1',
      memoryTrick:'"10-90 Rule" – skip the first 10 % and last 10 % of the truck.'
    },
    {
      id:'FC-C172-03', topic:'C172',
      question:'No samples shall be taken after what percentage of the load has been discharged?',
      answer:'90%',
      explanation:'The last 10 % of discharge may be stiffer or inconsistent. Stop sampling at 90 % discharged.',
      astmRef:'ASTM C172 §6.1',
      memoryTrick:'"10-90 Rule" – the valid sampling window is 10 % to 90 %.'
    },
    {
      id:'FC-C172-04', topic:'C172',
      question:'When must slump, temperature, and air content tests BEGIN after obtaining the final portion of the composite sample?',
      answer:'Within 5 minutes',
      explanation:'Fresh-concrete properties change rapidly. Starting these tests within 5 minutes ensures results reflect the concrete as delivered.',
      astmRef:'ASTM C172 §9.1',
      memoryTrick:'"5-5-15" – 5 min composite, 5 min start slump/temp/air, 15 min start cylinders.'
    },
    {
      id:'FC-C172-05', topic:'C172',
      question:'When must strength specimen molding BEGIN after obtaining the composite sample?',
      answer:'Within 15 minutes',
      explanation:'Concrete begins to stiffen. Starting cylinder molding within 15 minutes ensures the concrete is still workable and properly consolidated.',
      astmRef:'ASTM C172 §9.1',
      memoryTrick:'"5-5-15 Rule" – 15 minutes is the longest deadline!'
    },
    {
      id:'FC-C172-06', topic:'C172',
      question:'What must be done to the composite sample immediately before testing?',
      answer:'Remix (re-mix) the sample with a shovel to ensure homogeneity.',
      explanation:'Portions collected at different times can segregate. Remixing creates a uniform, representative sample before any test begins.',
      astmRef:'ASTM C172 §8.1',
      memoryTrick:'"Always stir before you test" – like shaking juice before pouring!'
    },
    {
      id:'FC-C172-07', topic:'C172',
      question:'Where should samples be obtained from a revolving drum mixer (transit mix truck)?',
      answer:'From the middle portion of the discharge (avoid the first and last portions).',
      explanation:'The middle of the discharge is most representative of the entire batch. First and last portions can be non-uniform.',
      astmRef:'ASTM C172 §6.2',
      memoryTrick:'"Take the middle slice" – like the best part of a sub sandwich!'
    },
    {
      id:'FC-C172-08', topic:'C172',
      question:'How many portions are required for a valid composite sample?',
      answer:'Two or more portions taken from different points in the discharge.',
      explanation:'A composite sample must represent the batch. Multiple portions from different discharge points average out any variability.',
      astmRef:'ASTM C172 §6.3',
      memoryTrick:'"Composite = Combined" – you need at least 2 to combine!'
    },
    {
      id:'FC-C172-09', topic:'C172',
      question:'What must be true about water and admixtures added at the job site before sampling?',
      answer:'All water and admixtures must be completely incorporated into the mix before sampling begins.',
      explanation:'Sampling before full incorporation gives an unrepresentative mix design result.',
      astmRef:'ASTM C172 §5.1',
      memoryTrick:'"Mix it all in first" – add, mix fully, THEN sample.'
    },
    {
      id:'FC-C172-10', topic:'C172',
      question:'How long can the sample remain unprotected from sun, wind, or other evaporation sources?',
      answer:'No more than 5 minutes.',
      explanation:'Rapid evaporation from the sample surface changes the water content and affects test results.',
      astmRef:'ASTM C172 §8.2',
      memoryTrick:'"5-minute exposure limit" – cover it or test it within 5 minutes!'
    },

    // ── ASTM C143 ──────────────────────────────────────────────────────────
    {
      id:'FC-C143-01', topic:'C143',
      question:'What are the three key dimensions of the slump cone?',
      answer:'Top (small end): 4 in (102 mm) | Bottom (large end): 8 in (203 mm) | Height: 12 in (305 mm)',
      explanation:'These precise dimensions are required to produce a standardized, repeatable test. Any deviation invalidates the equipment.',
      astmRef:'ASTM C143 §5.1',
      memoryTrick:'"4-8-12" – top, bottom, height – counts up in 4s then jumps to 12!'
    },
    {
      id:'FC-C143-02', topic:'C143',
      question:'How many layers are used to fill the slump cone, and how many rodding strokes per layer?',
      answer:'3 equal layers, 25 rodding strokes per layer.',
      explanation:'Three layers with 25 strokes each provide even consolidation throughout the mold without over-compacting.',
      astmRef:'ASTM C143 §7.4',
      memoryTrick:'"3 × 25 = 75 total strokes" – same layers/strokes as most concrete tests!'
    },
    {
      id:'FC-C143-03', topic:'C143',
      question:'How far should the tamping rod penetrate into the previous layer?',
      answer:'Approximately 1 inch (25 mm) into the underlying layer.',
      explanation:'Slight penetration bonds the layers together without significantly disturbing the lower layer.',
      astmRef:'ASTM C143 §7.4',
      memoryTrick:'"Just an inch" – barely graze the layer below!'
    },
    {
      id:'FC-C143-04', topic:'C143',
      question:'How long should it take to lift the slump cone after filling?',
      answer:'5 ± 2 seconds (approximately 5 seconds in a steady, upward, vertical motion).',
      explanation:'A controlled lift prevents jarring the concrete. Too fast may cause shearing; too slow risks the cone sticking or partially pulling the concrete.',
      astmRef:'ASTM C143 §7.5',
      memoryTrick:'"Count to 5" – one Mississippi, two Mississippi… lift steadily!'
    },
    {
      id:'FC-C143-05', topic:'C143',
      question:'What are the dimensions of the standard tamping rod used in the slump test?',
      answer:'5/8 in (16 mm) diameter, 24 in (600 mm) long, with a hemispherical tip.',
      explanation:'These dimensions provide the correct consolidation force for fresh concrete tests.',
      astmRef:'ASTM C143 §5.2',
      memoryTrick:'"5/8 inch, 2 feet long" – skinny rod, two feet!'
    },
    {
      id:'FC-C143-06', topic:'C143',
      question:'What surface must the slump test be performed on?',
      answer:'Flat, level, rigid, and non-absorptive surface.',
      explanation:'An uneven or absorbent surface alters how the concrete settles and can give false slump readings.',
      astmRef:'ASTM C143 §7.1',
      memoryTrick:'"FLAT" – Firm, Level, And Tight (non-absorptive)!'
    },
    {
      id:'FC-C143-07', topic:'C143',
      question:'What happens if the concrete shears off (slumps to one side) during the slump test?',
      answer:'The test is invalid. Discard and perform a second test on a fresh portion of the sample.',
      explanation:'A shear failure does not represent a true slump. Only a uniform subsidence qualifies as a valid slump measurement.',
      astmRef:'ASTM C143 §7.6',
      memoryTrick:'"Shear = Invalid – try again!"'
    },
    {
      id:'FC-C143-08', topic:'C143',
      question:'How is slump measured after lifting the cone?',
      answer:'Place the slump cone inverted beside the concrete. Lay the tamping rod horizontally across the inverted cone and measure the vertical distance from the rod to the highest point of the concrete.',
      explanation:'The slump value equals the difference between the original mold height (12 in) and the final height of the concrete.',
      astmRef:'ASTM C143 §7.6',
      memoryTrick:'"12 minus what remains" – how many inches did it drop?'
    },
    {
      id:'FC-C143-09', topic:'C143',
      question:'What should be done if the base plate moves during the slump test?',
      answer:'Discard the test and run it again – the test is invalid.',
      explanation:'Foot movement means the mold was not properly secured, potentially disturbing the concrete during rodding.',
      astmRef:'ASTM C143 §7.3',
      memoryTrick:'"Steady base = valid test" – stand firm on those footpieces!'
    },
    {
      id:'FC-C143-10', topic:'C143',
      question:'What is the purpose of the slump test?',
      answer:'To measure the consistency (workability) of fresh concrete.',
      explanation:'Slump indicates how easily concrete flows. It is used as a quality control check to verify the concrete is delivered at the specified consistency.',
      astmRef:'ASTM C143 §1.1',
      memoryTrick:'"Slump = how fluid" – the more it drops, the wetter it is!'
    },

    // ── ASTM C1064 ──────────────────────────────────────────────────────────
    {
      id:'FC-C1064-01', topic:'C1064',
      question:'What is the minimum immersion depth of the thermometer into the fresh concrete?',
      answer:'3 inches (75 mm)',
      explanation:'Shallow immersion risks reading air temperature instead of concrete temperature.',
      astmRef:'ASTM C1064 §6.1',
      memoryTrick:'"3 inches deep" – push it in like taking a turkey\'s temperature!'
    },
    {
      id:'FC-C1064-02', topic:'C1064',
      question:'How long must the thermometer remain immersed in the concrete before reading?',
      answer:'Minimum 2 minutes, or until the reading stabilizes.',
      explanation:'The thermometer needs time to reach thermal equilibrium with the concrete. Reading too soon gives an inaccurate result.',
      astmRef:'ASTM C1064 §6.2',
      memoryTrick:'"Wait 2 full minutes" – patience = accuracy!'
    },
    {
      id:'FC-C1064-03', topic:'C1064',
      question:'What is the required accuracy of the thermometer?',
      answer:'±1°C (±2°F)',
      explanation:'Temperature affects concrete strength development. The thermometer must be accurate enough to detect out-of-spec conditions.',
      astmRef:'ASTM C1064 §4.1',
      memoryTrick:'"Plus or minus 2 degrees F" – close, but within 2!'
    },
    {
      id:'FC-C1064-04', topic:'C1064',
      question:'What is the maximum graduation (smallest division) allowed on the thermometer?',
      answer:'0.5°C (1°F)',
      explanation:'Finer graduations allow more precise readings. Larger intervals would make it impossible to read within the required ±1°C accuracy.',
      astmRef:'ASTM C1064 §4.1',
      memoryTrick:'"Half-degree marks" – each mark is no bigger than 0.5°C (1°F).'
    },
    {
      id:'FC-C1064-05', topic:'C1064',
      question:'How much concrete must surround the thermometer during the measurement?',
      answer:'At least 3 inches (75 mm) from container sides and top surface.',
      explanation:'Adequate concrete cover isolates the sensor from container walls and ambient air, which may be at different temperatures.',
      astmRef:'ASTM C1064 §6.1',
      memoryTrick:'"3 inches of cover all around" – fully surround the tip!'
    },
    {
      id:'FC-C1064-06', topic:'C1064',
      question:'When must the temperature measurement BEGIN after obtaining the composite sample?',
      answer:'Within 5 minutes of obtaining the final portion of the sample.',
      explanation:'Concrete temperature changes over time; testing must start promptly after sampling.',
      astmRef:'ASTM C1064 §5.1',
      memoryTrick:'"Same 5-minute rule as all fresh concrete tests!"'
    },
    {
      id:'FC-C1064-07', topic:'C1064',
      question:'What happens if the thermometer contacts the container wall during testing?',
      answer:'The reading is invalid – remove, reposition, and re-read.',
      explanation:'Metal containers can conduct heat or cold from the environment, giving a false temperature reading.',
      astmRef:'ASTM C1064 §6.1',
      memoryTrick:'"Don\'t touch the walls!" – concrete only, no container contact!'
    },

    // ── ASTM C138 ──────────────────────────────────────────────────────────
    {
      id:'FC-C138-01', topic:'C138',
      question:'What is the formula for calculating the density (unit weight) of fresh concrete?',
      answer:'Density = (Mass of filled measure – Mass of empty measure) ÷ Volume of measure',
      explanation:'Net mass of concrete divided by container volume gives mass per unit volume (density).',
      astmRef:'ASTM C138 §10.1',
      memoryTrick:'"(Filled − Empty) ÷ Volume" – net weight over volume!'
    },
    {
      id:'FC-C138-02', topic:'C138',
      question:'What is the formula for calculating yield?',
      answer:'Yield = Total mass of all batch materials ÷ Density of concrete',
      explanation:'Yield is the actual volume of concrete produced per batch. Comparing to design yield reveals if you\'re getting the concrete volume you paid for.',
      astmRef:'ASTM C138 §11.1',
      memoryTrick:'"Batch weight ÷ density = how much you get!"'
    },
    {
      id:'FC-C138-03', topic:'C138',
      question:'What is the formula for gravimetric air content?',
      answer:'A (%) = [(T – D) ÷ T] × 100  |  T = theoretical air-free density, D = measured density',
      explanation:'The difference between theoretical and actual density indicates how much of the volume is air voids.',
      astmRef:'ASTM C138 §12.1',
      memoryTrick:'"T minus D over T, times 100" – how far below theoretical are you?'
    },
    {
      id:'FC-C138-04', topic:'C138',
      question:'What is the formula for relative yield?',
      answer:'Relative Yield = Measured Yield ÷ Design Yield',
      explanation:'>1.0 means more concrete volume than designed (lighter mix). <1.0 means less volume (denser mix).',
      astmRef:'ASTM C138 §11.2',
      memoryTrick:'"Actual ÷ design" – are you getting what was specified?'
    },
    {
      id:'FC-C138-05', topic:'C138',
      question:'What is the formula for cement factor?',
      answer:'Cement Factor = Mass of cement per batch ÷ Yield per batch',
      explanation:'Cement factor tells you the cement content per unit volume of concrete produced.',
      astmRef:'ASTM C138 §11.3',
      memoryTrick:'"Cement ÷ yield = cement per cubic yard/meter produced!"'
    },
    {
      id:'FC-C138-06', topic:'C138',
      question:'How many layers and rodding strokes are used when filling the unit weight measure?',
      answer:'3 equal layers, 25 rodding strokes per layer (standard measure size).',
      explanation:'Consistent consolidation in three layers ensures accurate density measurement without excessive voids.',
      astmRef:'ASTM C138 §8.3',
      memoryTrick:'"3 layers, 25 strokes" – same as slump and air test consolidation!'
    },
    {
      id:'FC-C138-07', topic:'C138',
      question:'How many mallet taps are required after rodding each layer in C138?',
      answer:'10 to 15 taps around the outside of the measure.',
      explanation:'Tapping closes rod holes and helps consolidate the concrete against the sides of the measure.',
      astmRef:'ASTM C138 §8.3',
      memoryTrick:'"10-15 taps" – tap around the rim after each layer!'
    },
    {
      id:'FC-C138-08', topic:'C138',
      question:'What is the minimum thickness of the strike-off plate used in ASTM C138?',
      answer:'1/4 inch (6 mm)',
      explanation:'The plate must be rigid enough to provide a flat, flush finish across the top of the measure.',
      astmRef:'ASTM C138 §5.3',
      memoryTrick:'"Quarter-inch min" – thick enough to not flex!'
    },

    // ── ASTM C231 ──────────────────────────────────────────────────────────
    {
      id:'FC-C231-01', topic:'C231',
      question:'What type of concrete cannot be reliably tested using ASTM C231 (pressure method)?',
      answer:'Concrete made with lightweight or porous aggregate.',
      explanation:'Porous aggregate absorbs applied pressure, causing the meter to overestimate air content. Use ASTM C173 (volumetric method) instead.',
      astmRef:'ASTM C231 §1.3',
      memoryTrick:'"Porous = pressure problems" – lightweight concrete needs the volumetric method!'
    },
    {
      id:'FC-C231-02', topic:'C231',
      question:'What is the purpose of the aggregate correction factor in ASTM C231?',
      answer:'To correct for the small amount of pressure absorbed by aggregate particles; it is subtracted from the meter reading.',
      explanation:'Even normal-weight aggregate has slight porosity. Without the correction, the reading would be slightly high.',
      astmRef:'ASTM C231 §9.4',
      memoryTrick:'"Aggregate absorbs pressure – subtract the correction!"'
    },
    {
      id:'FC-C231-03', topic:'C231',
      question:'What is the purpose of the petcocks (bleed valves) on the air pressure meter?',
      answer:'To flush air out of the water connections before testing; water is added until it squirts from both petcocks, then they are closed.',
      explanation:'Any air trapped in the water connections (outside the concrete) would falsely increase the reading.',
      astmRef:'ASTM C231 §9.3',
      memoryTrick:'"Water in, air out!" – when water squirts from both sides, air is purged!'
    },
    {
      id:'FC-C231-04', topic:'C231',
      question:'How should the air meter be handled after pressurizing to the initial pressure line?',
      answer:'Tilt and roll the meter approximately 45° in several directions to equalize pressure throughout the concrete.',
      explanation:'Rolling distributes pressure evenly through the sample for a more accurate reading.',
      astmRef:'ASTM C231 §9.5',
      memoryTrick:'"Roll it!" – tip it side to side like a barrel to mix the pressure!'
    },
    {
      id:'FC-C231-05', topic:'C231',
      question:'How many layers and rodding strokes are used to fill the pressure air meter bowl?',
      answer:'3 equal layers, 25 rodding strokes per layer.',
      explanation:'The same consolidation procedure used in C138 ensures the bowl is uniformly filled.',
      astmRef:'ASTM C231 §9.2',
      memoryTrick:'"3 × 25 again!" – consistent across all concrete tests!'
    },
    {
      id:'FC-C231-06', topic:'C231',
      question:'What should you do if the air pressure meter loses pressure during the test?',
      answer:'Find and fix the leak; the test is invalid and must be repeated.',
      explanation:'Lost pressure means air escaped from the system, making the reading unreliable.',
      astmRef:'ASTM C231 §9.5',
      memoryTrick:'"Leak = invalid, start over!" – no guessing with leaking equipment.'
    },

    // ── ASTM C173 ──────────────────────────────────────────────────────────
    {
      id:'FC-C173-01', topic:'C173',
      question:'When is the volumetric method (ASTM C173) preferred over the pressure method (ASTM C231)?',
      answer:'When testing concrete containing lightweight or porous aggregate.',
      explanation:'Porous aggregate absorbs pressure (C231 error) but does not affect liquid-displacement measurements (C173 accuracy).',
      astmRef:'ASTM C173 §1.1',
      memoryTrick:'"Lightweight = volumetric" – when pressure fails, use volume!'
    },
    {
      id:'FC-C173-02', topic:'C173',
      question:'Why is isopropyl alcohol added during the volumetric air content test?',
      answer:'To break surface tension and dissipate foam on the liquid surface, allowing an accurate meniscus reading.',
      explanation:'Foam above the liquid surface makes it impossible to read the graduated neck accurately. A few drops of alcohol eliminates foam instantly.',
      astmRef:'ASTM C173 §9.4',
      memoryTrick:'"Alcohol kills foam" – a few drops and the foam disappears!'
    },
    {
      id:'FC-C173-03', topic:'C173',
      question:'How do you know when the rolling/agitation phase is complete in ASTM C173?',
      answer:'When the liquid level in the neck reads the same on successive rolling cycles (stable reading).',
      explanation:'As long as the reading keeps dropping, air is still being expelled. Once stable, all the entrained air has been accounted for.',
      astmRef:'ASTM C173 §9.5',
      memoryTrick:'"Stable = stop rolling!" – the number stops moving, you stop moving!'
    },
    {
      id:'FC-C173-04', topic:'C173',
      question:'Where is the meniscus read on the graduated neck of the volumetric air meter?',
      answer:'At the bottom of the curved meniscus.',
      explanation:'Standard liquid measurement convention is to read the bottom of the concave meniscus.',
      astmRef:'ASTM C173 §9.6',
      memoryTrick:'"Always read the bottom curve" – same as a graduated cylinder in chemistry!'
    },
    {
      id:'FC-C173-05', topic:'C173',
      question:'Why is the volumetric method more accurate for lightweight aggregate concrete?',
      answer:'Lightweight aggregate absorbs air pressure (C231 error) but does not absorb the water used in the volumetric method.',
      explanation:'The liquid in C173 is not pressurized, so porous aggregate cannot absorb it and create a false reading.',
      astmRef:'ASTM C173 §1.1',
      memoryTrick:'"Water vs. pressure – porous aggregate can\'t absorb the liquid measurement!"'
    },

    // ── ASTM C31 ──────────────────────────────────────────────────────────
    {
      id:'FC-C31-01', topic:'C31',
      question:'What are the two standard cylinder sizes for compressive strength testing?',
      answer:'4 × 8 inches (100 × 200 mm) and 6 × 12 inches (150 × 300 mm)',
      explanation:'Both maintain a 2:1 height-to-diameter ratio. 4×8 cylinders are smaller and easier to handle. 6×12 are traditional standard size.',
      astmRef:'ASTM C31 §5.1',
      memoryTrick:'"4-8 and 6-12 – both are 2:1 ratio!"'
    },
    {
      id:'FC-C31-02', topic:'C31',
      question:'How many layers are required for 6×12 cylinders? For 4×8 cylinders?',
      answer:'6×12 in = 3 equal layers | 4×8 in = 2 equal layers',
      explanation:'Layer count corresponds to height divided by approximately 4 inches per layer.',
      astmRef:'ASTM C31 §7.3',
      memoryTrick:'"Big cylinder = 3 layers, small cylinder = 2 layers!"'
    },
    {
      id:'FC-C31-03', topic:'C31',
      question:'What does SCREW stand for in cylinder identification?',
      answer:'S = Sample ID | C = Cast date and time | R = Rodded or vibrated | E = Engineer/project info | W = Water added at site',
      explanation:'Every cylinder must be labeled immediately after casting with all SCREW information for traceability.',
      astmRef:'ASTM C31 §9.1',
      memoryTrick:'"SCREW it to the label" – everything you need to know in one word!'
    },
    {
      id:'FC-C31-04', topic:'C31',
      question:'What are the initial curing temperature requirements for fresh concrete cylinders?',
      answer:'60°F to 80°F (16°C to 27°C)',
      explanation:'This range is optimal for cement hydration during the first 24 hours. Too cold slows strength gain; too hot causes uneven rapid hydration.',
      astmRef:'ASTM C31 §10.1',
      memoryTrick:'"60-80°F – comfortable room temperature for people AND concrete!"'
    },
    {
      id:'FC-C31-05', topic:'C31',
      question:'When should cylinder molds be removed after casting?',
      answer:'Between 20 and 48 hours after casting.',
      explanation:'Too early (< 20 hours) and concrete may not have enough strength to hold its shape; too late (> 48 hours) can cause demold cracking.',
      astmRef:'ASTM C31 §10.3',
      memoryTrick:'"20-48 hours – remove before 2 days!"'
    },
    {
      id:'FC-C31-06', topic:'C31',
      question:'What is the maximum time after molding that cylinders must be placed in their initial curing environment?',
      answer:'Within 20 minutes of molding, protect and move to proper curing location.',
      explanation:'Quick placement in a 60-80°F environment prevents extremes from affecting early-age strength.',
      astmRef:'ASTM C31 §10.1',
      memoryTrick:'"20-minute protection rule" – move them fast!'
    },
    {
      id:'FC-C31-07', topic:'C31',
      question:'How many rodding strokes per layer are used for 6×12 cylinders?',
      answer:'25 strokes per layer.',
      explanation:'Based on approximately 1 stroke per 2 in² of top surface area, a 6-inch diameter cylinder requires 25 strokes.',
      astmRef:'ASTM C31 §7.3',
      memoryTrick:'"25 strokes – always 25 for the standard rod tests!"'
    },
    {
      id:'FC-C31-08', topic:'C31',
      question:'What information must appear on cylinder labels immediately after casting?',
      answer:'SCREW: Sample ID, Cast date/time, Rodded or vibrated method, Engineer/project name, Water additions at site.',
      explanation:'Complete labeling ensures the cylinders can be identified and results attributed to the correct pour.',
      astmRef:'ASTM C31 §9.1',
      memoryTrick:'"SCREW everything on the label" – missing any SCREW info can fail you!'
    },

    // ── CALCULATIONS ──────────────────────────────────────────────────────
    {
      id:'FC-CALC-01', topic:'CALC',
      question:'A measure has a volume of 0.25 ft³. Filled weight = 42.5 lb, empty weight = 6.0 lb. What is the density?',
      answer:'Density = (42.5 – 6.0) / 0.25 = 36.5 / 0.25 = 146 lb/ft³',
      explanation:'Subtract empty measure weight from filled measure weight to get the mass of concrete, then divide by the measure volume.',
      astmRef:'ASTM C138 §10.1',
      memoryTrick:'"Net weight ÷ volume" – always subtract the empty container first!'
    },
    {
      id:'FC-CALC-02', topic:'CALC',
      question:'Total batch materials = 3,900 lb. Measured density = 148 lb/ft³. What is the yield?',
      answer:'Yield = 3,900 ÷ 148 = 26.35 ft³ ≈ 0.976 yd³',
      explanation:'Divide total batch weight by density to find the volume of concrete produced.',
      astmRef:'ASTM C138 §11.1',
      memoryTrick:'"Batch ÷ density = yield" – divide the pile by how heavy it is per unit!'
    },
    {
      id:'FC-CALC-03', topic:'CALC',
      question:'Theoretical air-free density = 152 lb/ft³. Measured density = 147 lb/ft³. What is the gravimetric air content?',
      answer:'A = [(152 – 147) / 152] × 100 = [5 / 152] × 100 ≈ 3.3%',
      explanation:'The 5 lb/ft³ difference between theoretical and measured represents the air voids. Dividing by theoretical density and multiplying by 100 gives the percentage.',
      astmRef:'ASTM C138 §12.1',
      memoryTrick:'"T minus D over T, times 100" – how much lighter than air-free?'
    },
    {
      id:'FC-CALC-04', topic:'CALC',
      question:'Design yield = 27.0 ft³, measured yield = 26.5 ft³. What is the relative yield?',
      answer:'Relative Yield = 26.5 / 27.0 = 0.981',
      explanation:'< 1.0 means the concrete is slightly denser/less voluminous than designed. > 1.0 means more volume (could indicate excess air or water).',
      astmRef:'ASTM C138 §11.2',
      memoryTrick:'"Measured ÷ designed" – if under 1.0, you\'re short on volume!'
    },

    // ── EQUIPMENT ──────────────────────────────────────────────────────────
    {
      id:'FC-EQUIP-01', topic:'EQUIP',
      question:'What are the standard dimensions of the tamping rod used in fresh concrete tests?',
      answer:'5/8 in (16 mm) diameter × 24 in (600 mm) long with a hemispherical tip.',
      explanation:'Standardized rod dimensions ensure consistent consolidation force across all concrete testing procedures.',
      astmRef:'ASTM C143 §5.2 / ASTM C138 §5.2',
      memoryTrick:'"5/8 diameter, 2 feet long" – skinny and exactly 2 feet!'
    },
    {
      id:'FC-EQUIP-02', topic:'EQUIP',
      question:'What type and weight of mallet is used for ASTM C138 and C231 consolidation?',
      answer:'Rubber or rawhide mallet, approximately 1.25 lb (0.6 kg).',
      explanation:'A soft mallet provides enough impact to close voids without over-compacting the concrete.',
      astmRef:'ASTM C138 §5.3',
      memoryTrick:'"Soft and light – about 1.25 lbs of rubber mallet!"'
    },
    {
      id:'FC-EQUIP-03', topic:'EQUIP',
      question:'What are the required dimensions of the slump cone?',
      answer:'Top: 4 in (102 mm) | Bottom: 8 in (203 mm) | Height: 12 in (305 mm)',
      explanation:'Standardized cone dimensions ensure comparable results globally.',
      astmRef:'ASTM C143 §5.1',
      memoryTrick:'"4-8-12 – small to large, top to bottom!"'
    },
    {
      id:'FC-EQUIP-04', topic:'EQUIP',
      question:'What is the minimum thickness of the strike-off plate for unit weight testing?',
      answer:'1/4 inch (6 mm)',
      explanation:'A plate thinner than 6 mm may flex and not provide a flat strike-off surface.',
      astmRef:'ASTM C138 §5.3',
      memoryTrick:'"Quarter-inch or thicker" – rigid enough to stay flat!'
    },

    // ── EXAM TIPS ──────────────────────────────────────────────────────────
    {
      id:'FC-EXAM-01', topic:'EXAM',
      question:'What are the three critical timing rules from ASTM C172?',
      answer:'① Composite sample obtained within 5 minutes  ② Slump/temp/air tests BEGIN within 5 minutes  ③ Cylinder molding BEGINS within 15 minutes',
      explanation:'These are the most-tested time limits in the ACI CP-1 exam. Violating any one of them invalidates the test.',
      astmRef:'ASTM C172 §6.3, §9.1',
      memoryTrick:'"5-5-15" – the magic timing sequence you MUST know!'
    },
    {
      id:'FC-EXAM-02', topic:'EXAM',
      question:'What is the "10-90 Rule" in concrete sampling?',
      answer:'Never sample from the first 10% or last 10% of the truck discharge. Sample between 10% and 90% of the load.',
      explanation:'The first and last portions may be unrepresentative. The valid sampling window is 10–90%.',
      astmRef:'ASTM C172 §6.1',
      memoryTrick:'"10-90" – the danger zones are at each end of discharge!'
    },
    {
      id:'FC-EXAM-03', topic:'EXAM',
      question:'What are the most common mistakes that invalidate a concrete test?',
      answer:'1. Not remixing sample before testing  2. Exceeding 5-min or 15-min timing limits  3. Shearing in slump test  4. Thermometer touching container  5. Not applying aggregate correction factor (C231)',
      explanation:'These procedural errors are frequently tested in both the written and practical exams.',
      astmRef:'ASTM C172, C143, C1064, C231',
      memoryTrick:'"Remix, time, no-shear, no-contact, correct" – five killer mistakes!'
    },
    {
      id:'FC-EXAM-04', topic:'EXAM',
      question:'List the verbal callouts a technician should make during the slump test practical exam.',
      answer:'"Starting the slump test, [time]" | "Layer 1, 25 strokes" | "Layer 2, 25 strokes, 1 inch penetration" | "Layer 3, 25 strokes" | "Striking off" | "Lifting cone – start: [time]" | "Measuring slump – [X] inches"',
      explanation:'Verbal callouts demonstrate procedural knowledge to the examiner. Calling out your steps shows you know each procedure.',
      astmRef:'ACI CP-1 Practical Exam',
      memoryTrick:'"Talk your way through it" – if you can say it, you know it!'
    }
  ],

  // ─────────────────────────────────────────────────────────────────────────
  // MULTIPLE-CHOICE QUESTIONS
  // ─────────────────────────────────────────────────────────────────────────
  questions: [
    // ── ASTM C172 ──────────────────────────────────────────────────────────
    {
      id:'MC-C172-01', topic:'C172', type:'multiple-choice', difficulty:'easy',
      question:'What is the maximum time allowed between obtaining the first and final portions of a composite sample?',
      options:['2 minutes','5 minutes','10 minutes','15 minutes'],
      correct:1,
      explanation:'ASTM C172 §6.3 requires the entire composite sample be obtained within 5 minutes.',
      astmRef:'ASTM C172 §6.3'
    },
    {
      id:'MC-C172-02', topic:'C172', type:'multiple-choice', difficulty:'easy',
      question:'No samples shall be taken before what percentage of the load has been discharged?',
      options:['5%','10%','15%','20%'],
      correct:1,
      explanation:'The first 10% of discharge may not be representative. Sampling must wait until at least 10% has discharged.',
      astmRef:'ASTM C172 §6.1'
    },
    {
      id:'MC-C172-03', topic:'C172', type:'multiple-choice', difficulty:'easy',
      question:'No samples shall be taken after what percentage of the load has been discharged?',
      options:['75%','80%','90%','95%'],
      correct:2,
      explanation:'The last 10% of discharge may be non-representative. Sampling must stop at 90%.',
      astmRef:'ASTM C172 §6.1'
    },
    {
      id:'MC-C172-04', topic:'C172', type:'multiple-choice', difficulty:'medium',
      question:'Within what time must slump, temperature, and air content tests BEGIN after obtaining the final portion of the composite sample?',
      options:['2 minutes','2.5 minutes','5 minutes','15 minutes'],
      correct:2,
      explanation:'ASTM C172 §9.1 requires slump, temperature, and air content tests to begin within 5 minutes of obtaining the final portion.',
      astmRef:'ASTM C172 §9.1'
    },
    {
      id:'MC-C172-05', topic:'C172', type:'multiple-choice', difficulty:'medium',
      question:'Within what time must strength specimen molding BEGIN after obtaining the composite sample?',
      options:['5 minutes','10 minutes','15 minutes','20 minutes'],
      correct:2,
      explanation:'Cylinder molding must begin within 15 minutes per ASTM C172 §9.1.',
      astmRef:'ASTM C172 §9.1'
    },
    {
      id:'MC-C172-06', topic:'C172', type:'multiple-choice', difficulty:'easy',
      question:'What must be done to the composite sample immediately before testing begins?',
      options:['Add mix water to maintain workability','Vibrate the sample for 30 seconds','Remix the sample with a shovel','Let the sample rest for 2 minutes'],
      correct:2,
      explanation:'The sample must be remixed to homogenize portions collected from different points in the discharge.',
      astmRef:'ASTM C172 §8.1'
    },
    {
      id:'MC-C172-07', topic:'C172', type:'multiple-choice', difficulty:'medium',
      question:'Where should samples be obtained from a revolving drum mixer?',
      options:['From the first third of discharge','From the middle portion of discharge','From the last third of discharge','From any convenient point'],
      correct:1,
      explanation:'The middle portion of the discharge is most representative of the entire batch.',
      astmRef:'ASTM C172 §6.2'
    },
    {
      id:'MC-C172-08', topic:'C172', type:'multiple-choice', difficulty:'easy',
      question:'What is the minimum number of portions required for a composite sample?',
      options:['1','2','3','4'],
      correct:1,
      explanation:'A composite sample requires at least 2 portions taken from different points in the batch discharge.',
      astmRef:'ASTM C172 §6.3'
    },
    {
      id:'MC-C172-09', topic:'C172', type:'scenario', difficulty:'hard',
      question:'A technician samples concrete at 3% of discharge, then again at 50% and 80% of discharge. The portions are combined and remixed. What is WRONG with this procedure?',
      options:['Nothing is wrong; the procedure is correct','The sample at 3% of discharge violates the 10% minimum rule','Three portions are too many for a composite sample','The portions should not be combined and remixed'],
      correct:1,
      explanation:'ASTM C172 §6.1 prohibits sampling before 10% of the load has been discharged. The 3% sample is outside the allowable window.',
      astmRef:'ASTM C172 §6.1'
    },
    {
      id:'MC-C172-10', topic:'C172', type:'scenario', difficulty:'hard',
      question:'A technician obtains the first portion at 10:00 AM and the final portion at 10:07 AM. What is the problem?',
      options:['No problem – 7 minutes is within the limit','The composite sample exceeds the 5-minute collection window','Sampling should occur at the 15-minute mark','The time should be recorded in military time only'],
      correct:1,
      explanation:'ASTM C172 §6.3 requires all composite sample portions be obtained within 5 minutes. Seven minutes violates this requirement.',
      astmRef:'ASTM C172 §6.3'
    },

    // ── ASTM C143 ──────────────────────────────────────────────────────────
    {
      id:'MC-C143-01', topic:'C143', type:'multiple-choice', difficulty:'easy',
      question:'What is the top (small end) diameter of the standard slump cone?',
      options:['2 inches','3 inches','4 inches','6 inches'],
      correct:2,
      explanation:'ASTM C143 §5.1 specifies the small end of the slump cone as 4 inches (102 mm).',
      astmRef:'ASTM C143 §5.1'
    },
    {
      id:'MC-C143-02', topic:'C143', type:'multiple-choice', difficulty:'easy',
      question:'What is the bottom (large end) diameter of the standard slump cone?',
      options:['4 inches','6 inches','8 inches','10 inches'],
      correct:2,
      explanation:'The base of the slump cone is 8 inches (203 mm) in diameter.',
      astmRef:'ASTM C143 §5.1'
    },
    {
      id:'MC-C143-03', topic:'C143', type:'multiple-choice', difficulty:'easy',
      question:'What is the height of the standard slump cone?',
      options:['8 inches','10 inches','12 inches','16 inches'],
      correct:2,
      explanation:'The slump cone is 12 inches (305 mm) tall.',
      astmRef:'ASTM C143 §5.1'
    },
    {
      id:'MC-C143-04', topic:'C143', type:'multiple-choice', difficulty:'easy',
      question:'How many layers are used to fill the slump cone?',
      options:['1','2','3','4'],
      correct:2,
      explanation:'ASTM C143 §7.4 requires 3 equal layers when filling the slump cone.',
      astmRef:'ASTM C143 §7.4'
    },
    {
      id:'MC-C143-05', topic:'C143', type:'multiple-choice', difficulty:'easy',
      question:'How many rodding strokes are applied to each layer?',
      options:['10','15','25','30'],
      correct:2,
      explanation:'25 rodding strokes per layer are required by ASTM C143 §7.4.',
      astmRef:'ASTM C143 §7.4'
    },
    {
      id:'MC-C143-06', topic:'C143', type:'multiple-choice', difficulty:'medium',
      question:'How far should the tamping rod penetrate into the previously placed layer?',
      options:['1/2 inch','1 inch','2 inches','3 inches'],
      correct:1,
      explanation:'The rod should just penetrate through the upper layer into the layer below by approximately 1 inch (25 mm).',
      astmRef:'ASTM C143 §7.4'
    },
    {
      id:'MC-C143-07', topic:'C143', type:'multiple-choice', difficulty:'medium',
      question:'How long should it take to lift the slump cone?',
      options:['1 to 2 seconds','3 ± 1 seconds','5 ± 2 seconds','10 seconds'],
      correct:2,
      explanation:'ASTM C143 §7.5 requires the cone be lifted in approximately 5 ± 2 seconds in a steady upward motion.',
      astmRef:'ASTM C143 §7.5'
    },
    {
      id:'MC-C143-08', topic:'C143', type:'multiple-choice', difficulty:'easy',
      question:'What is the diameter of the standard tamping rod?',
      options:['1/2 inch','5/8 inch','3/4 inch','1 inch'],
      correct:1,
      explanation:'ASTM C143 §5.2 specifies a 5/8-inch (16 mm) diameter tamping rod.',
      astmRef:'ASTM C143 §5.2'
    },
    {
      id:'MC-C143-09', topic:'C143', type:'multiple-choice', difficulty:'easy',
      question:'What is the length of the standard tamping rod?',
      options:['12 inches','18 inches','24 inches','30 inches'],
      correct:2,
      explanation:'The standard tamping rod is 24 inches (600 mm) long.',
      astmRef:'ASTM C143 §5.2'
    },
    {
      id:'MC-C143-10', topic:'C143', type:'multiple-choice', difficulty:'medium',
      question:'How is slump measured after the cone is lifted?',
      options:['Height of the concrete pile from the base plate','Difference between 12 inches and the highest point of the concrete','Width of spread of the concrete','Average height of the concrete pile'],
      correct:1,
      explanation:'Slump = 12 in – height of the highest point of the concrete. The inverted cone is placed next to the concrete and a rod is laid across the top.',
      astmRef:'ASTM C143 §7.6'
    },
    {
      id:'MC-C143-11', topic:'C143', type:'multiple-choice', difficulty:'medium',
      question:'Which condition makes a slump test INVALID?',
      options:['Slump is greater than 8 inches','The concrete shears (collapses to one side)','Temperature is above 90°F','The third layer required 30 strokes'],
      correct:1,
      explanation:'A shear collapse does not represent a true slump. The test must be discarded and repeated on a new portion.',
      astmRef:'ASTM C143 §7.6'
    },
    {
      id:'MC-C143-12', topic:'C143', type:'scenario', difficulty:'hard',
      question:'During a slump test, the base plate shifts slightly when the technician is rodding the second layer. What should the technician do?',
      options:['Continue the test and note the movement','Discard the test and start over on a new sample','Complete the test but reduce slump by 0.5 inch','Only discard if the base moved more than 1 inch'],
      correct:1,
      explanation:'If the base plate moves, the test is invalid and must be discarded. The technician should start fresh on a new portion.',
      astmRef:'ASTM C143 §7.3'
    },

    // ── ASTM C1064 ──────────────────────────────────────────────────────────
    {
      id:'MC-C1064-01', topic:'C1064', type:'multiple-choice', difficulty:'easy',
      question:'What is the minimum depth the thermometer must be immersed into fresh concrete?',
      options:['1 inch','2 inches','3 inches','4 inches'],
      correct:2,
      explanation:'ASTM C1064 §6.1 requires a minimum immersion depth of 3 inches (75 mm).',
      astmRef:'ASTM C1064 §6.1'
    },
    {
      id:'MC-C1064-02', topic:'C1064', type:'multiple-choice', difficulty:'easy',
      question:'How long must the thermometer remain in the concrete before reading the temperature?',
      options:['30 seconds','1 minute','2 minutes minimum, or until stable','5 minutes minimum'],
      correct:2,
      explanation:'The thermometer must remain immersed for at least 2 minutes, or until the reading stabilizes.',
      astmRef:'ASTM C1064 §6.2'
    },
    {
      id:'MC-C1064-03', topic:'C1064', type:'multiple-choice', difficulty:'medium',
      question:'What accuracy is required of the temperature-measuring device?',
      options:['±0.5°C (±1°F)','±1°C (±2°F)','±2°C (±4°F)','±5°F'],
      correct:1,
      explanation:'ASTM C1064 §4.1 requires thermometer accuracy of ±1°C (±2°F).',
      astmRef:'ASTM C1064 §4.1'
    },
    {
      id:'MC-C1064-04', topic:'C1064', type:'multiple-choice', difficulty:'medium',
      question:'What is the maximum graduation (division size) allowed on the thermometer?',
      options:['0.25°C','0.5°C (1°F)','1°C (2°F)','2°C (5°F)'],
      correct:1,
      explanation:'Graduations must be no larger than 0.5°C (1°F) to permit accurate readings.',
      astmRef:'ASTM C1064 §4.1'
    },
    {
      id:'MC-C1064-05', topic:'C1064', type:'multiple-choice', difficulty:'medium',
      question:'Within what time must the temperature test begin after obtaining the composite sample?',
      options:['2 minutes','5 minutes','10 minutes','15 minutes'],
      correct:1,
      explanation:'Like all fresh concrete property tests, temperature measurement must begin within 5 minutes of obtaining the final sample portion.',
      astmRef:'ASTM C1064 §5.1 / ASTM C172 §9.1'
    },
    {
      id:'MC-C1064-06', topic:'C1064', type:'scenario', difficulty:'hard',
      question:'A technician inserts the thermometer but the tip touches the side of the metal container. After 2 minutes, the temperature reads 62°F. What is the problem?',
      options:['No problem; 62°F is within the acceptable range','The thermometer tip must not contact the container – the reading is invalid','The thermometer should be read after 3 minutes only','62°F is too cold for proper testing'],
      correct:1,
      explanation:'Contact with the container wall means the thermometer may be reading metal temperature, not concrete temperature. The reading is invalid.',
      astmRef:'ASTM C1064 §6.1'
    },

    // ── ASTM C138 ──────────────────────────────────────────────────────────
    {
      id:'MC-C138-01', topic:'C138', type:'multiple-choice', difficulty:'easy',
      question:'What is the correct formula for calculating the density (unit weight) of fresh concrete?',
      options:[
        'Density = (Empty measure + Full measure) ÷ Volume',
        'Density = (Full measure – Empty measure) ÷ Volume',
        'Density = Full measure weight ÷ Volume',
        'Density = Full measure weight × Volume'
      ],
      correct:1,
      explanation:'Net mass of concrete (filled minus empty) divided by measure volume gives density.',
      astmRef:'ASTM C138 §10.1'
    },
    {
      id:'MC-C138-02', topic:'C138', type:'multiple-choice', difficulty:'easy',
      question:'How many layers are used when filling the unit weight measure?',
      options:['1','2','3','4'],
      correct:2,
      explanation:'Three equal layers with rodding consolidation are required per ASTM C138 §8.3.',
      astmRef:'ASTM C138 §8.3'
    },
    {
      id:'MC-C138-03', topic:'C138', type:'multiple-choice', difficulty:'easy',
      question:'How many rodding strokes are applied per layer in the unit weight test?',
      options:['10','15','25','35'],
      correct:2,
      explanation:'25 rodding strokes per layer are required for standard size measures.',
      astmRef:'ASTM C138 §8.3'
    },
    {
      id:'MC-C138-04', topic:'C138', type:'multiple-choice', difficulty:'medium',
      question:'How many mallet taps are required after rodding each layer?',
      options:['5 taps','10–15 taps','20 taps','25 taps'],
      correct:1,
      explanation:'10 to 15 mallet taps per layer are specified to close rod holes and consolidate the concrete.',
      astmRef:'ASTM C138 §8.3'
    },
    {
      id:'MC-C138-05', topic:'C138', type:'multiple-choice', difficulty:'medium',
      question:'What is the minimum thickness of the strike-off plate for unit weight testing?',
      options:['1/8 inch','1/4 inch','3/8 inch','1/2 inch'],
      correct:1,
      explanation:'ASTM C138 §5.3 requires the strike-off plate be at least 1/4 inch (6 mm) thick to stay rigid.',
      astmRef:'ASTM C138 §5.3'
    },
    {
      id:'MC-C138-06', topic:'C138', type:'multiple-choice', difficulty:'medium',
      question:'What is the formula for gravimetric air content?',
      options:[
        'A (%) = [(D – T) / T] × 100',
        'A (%) = [(T – D) / T] × 100',
        'A (%) = [(T + D) / T] × 100',
        'A (%) = (T / D) × 100'
      ],
      correct:1,
      explanation:'A = [(T – D) / T] × 100, where T = theoretical air-free density and D = measured density.',
      astmRef:'ASTM C138 §12.1'
    },
    {
      id:'MC-C138-07', topic:'C138', type:'multiple-choice', difficulty:'medium',
      question:'What is the formula for relative yield?',
      options:[
        'Relative Yield = Design Yield / Measured Yield',
        'Relative Yield = Measured Yield / Design Yield',
        'Relative Yield = Design Yield × Measured Yield',
        'Relative Yield = Measured Yield – Design Yield'
      ],
      correct:1,
      explanation:'Relative Yield = Measured / Design. Values > 1.0 = more volume than designed.',
      astmRef:'ASTM C138 §11.2'
    },
    {
      id:'MC-C138-08', topic:'C138', type:'multiple-choice', difficulty:'medium',
      question:'What is the formula for yield?',
      options:[
        'Yield = Density ÷ Total batch mass',
        'Yield = Total batch mass ÷ Density',
        'Yield = Density × Total batch mass',
        'Yield = Total batch mass – Density'
      ],
      correct:1,
      explanation:'Yield = Total batch mass ÷ Density. This gives the volume of concrete produced per batch.',
      astmRef:'ASTM C138 §11.1'
    },

    // ── ASTM C231 ──────────────────────────────────────────────────────────
    {
      id:'MC-C231-01', topic:'C231', type:'multiple-choice', difficulty:'easy',
      question:'ASTM C231 (pressure method) should NOT be used for which type of concrete?',
      options:['High-slump concrete','Hot-weather concrete','Lightweight aggregate concrete','Low-air concrete'],
      correct:2,
      explanation:'Porous/lightweight aggregate absorbs air pressure and causes the pressure meter to overestimate air content.',
      astmRef:'ASTM C231 §1.3'
    },
    {
      id:'MC-C231-02', topic:'C231', type:'multiple-choice', difficulty:'medium',
      question:'What is done with the aggregate correction factor when calculating final air content?',
      options:['Added to the meter reading','Subtracted from the meter reading','Multiplied by the meter reading','It is recorded but not used in calculations'],
      correct:1,
      explanation:'The aggregate correction factor accounts for pressure absorbed by aggregate and is subtracted from the meter reading.',
      astmRef:'ASTM C231 §9.4'
    },
    {
      id:'MC-C231-03', topic:'C231', type:'multiple-choice', difficulty:'medium',
      question:'What is the purpose of the petcocks (bleed valves) on the air pressure meter?',
      options:['To add extra pressure','To flush trapped air from the water connections before testing','To release pressure after testing','To measure aggregate correction factor'],
      correct:1,
      explanation:'Petcocks allow water to flush all air from the connecting passages. When water squirts from both, the air is purged.',
      astmRef:'ASTM C231 §9.3'
    },
    {
      id:'MC-C231-04', topic:'C231', type:'multiple-choice', difficulty:'easy',
      question:'How many layers are used to fill the pressure air meter bowl?',
      options:['1','2','3','4'],
      correct:2,
      explanation:'3 equal layers with 25 rodding strokes per layer are required for ASTM C231.',
      astmRef:'ASTM C231 §9.2'
    },
    {
      id:'MC-C231-05', topic:'C231', type:'multiple-choice', difficulty:'medium',
      question:'What should be done after pressurizing the meter to the initial pressure line?',
      options:['Read the gauge immediately','Wait 5 minutes before reading','Tilt and roll the meter approximately 45° in several directions, then read','Tap the gauge twice and read'],
      correct:2,
      explanation:'Rolling distributes the pressure evenly through the concrete sample for a more accurate reading.',
      astmRef:'ASTM C231 §9.5'
    },
    {
      id:'MC-C231-06', topic:'C231', type:'scenario', difficulty:'hard',
      question:'After pressurizing the air meter, the gauge slowly drops from the initial pressure line without releasing the valve. What should the technician do?',
      options:['Record the reading at the lower pressure','Re-pump to initial pressure and take the reading','Identify and fix the leak; the test is invalid and must be repeated','Add more water through the petcocks'],
      correct:2,
      explanation:'Pressure loss indicates a leak. A leaking meter gives unreliable results. The test must be repeated after finding and fixing the leak.',
      astmRef:'ASTM C231 §9.5'
    },

    // ── ASTM C173 ──────────────────────────────────────────────────────────
    {
      id:'MC-C173-01', topic:'C173', type:'multiple-choice', difficulty:'easy',
      question:'ASTM C173 (volumetric method) is preferred over ASTM C231 when testing which type of concrete?',
      options:['High-slump concrete','Cold-weather concrete','Lightweight or porous aggregate concrete','High-strength concrete'],
      correct:2,
      explanation:'Porous/lightweight aggregate absorbs pressure (making C231 unreliable) but does not affect the liquid-displacement measurement of C173.',
      astmRef:'ASTM C173 §1.1'
    },
    {
      id:'MC-C173-02', topic:'C173', type:'multiple-choice', difficulty:'easy',
      question:'Why is isopropyl alcohol added during the ASTM C173 volumetric test?',
      options:['To sterilize the equipment','To dissolve cement paste on the neck','To break surface tension and dissipate foam for an accurate reading','To adjust the pH of the concrete'],
      correct:2,
      explanation:'Foam obscures the liquid level in the graduated neck. A few drops of isopropyl alcohol eliminates foam instantly.',
      astmRef:'ASTM C173 §9.4'
    },
    {
      id:'MC-C173-03', topic:'C173', type:'multiple-choice', difficulty:'medium',
      question:'How do you know when the rolling/agitation in ASTM C173 is complete?',
      options:['After 45 rolls regardless of reading','When the liquid level is stable on successive readings','After 5 minutes of rolling','When foam appears in the neck'],
      correct:1,
      explanation:'Continue rolling until the liquid level reads the same on two successive checks – this indicates all entrained air has been displaced.',
      astmRef:'ASTM C173 §9.5'
    },
    {
      id:'MC-C173-04', topic:'C173', type:'multiple-choice', difficulty:'medium',
      question:'Where should the meniscus be read on the graduated neck?',
      options:['At the top of the meniscus','In the middle of the meniscus','At the bottom of the meniscus','At the point where it meets the glass'],
      correct:2,
      explanation:'Standard practice for liquid measurement: always read at the bottom of the concave meniscus.',
      astmRef:'ASTM C173 §9.6'
    },

    // ── ASTM C31 ──────────────────────────────────────────────────────────
    {
      id:'MC-C31-01', topic:'C31', type:'multiple-choice', difficulty:'easy',
      question:'How many layers are used when making 6×12 inch concrete cylinders?',
      options:['1','2','3','4'],
      correct:2,
      explanation:'6×12 cylinders require 3 equal layers of approximately 4 inches each.',
      astmRef:'ASTM C31 §7.3'
    },
    {
      id:'MC-C31-02', topic:'C31', type:'multiple-choice', difficulty:'easy',
      question:'How many layers are used when making 4×8 inch concrete cylinders?',
      options:['1','2','3','4'],
      correct:1,
      explanation:'4×8 cylinders are filled in 2 equal layers of approximately 4 inches each.',
      astmRef:'ASTM C31 §7.3'
    },
    {
      id:'MC-C31-03', topic:'C31', type:'multiple-choice', difficulty:'medium',
      question:'In the SCREW acronym for cylinder identification, what does the "R" stand for?',
      options:['Required strength','Rodded or vibrated (consolidation method)','Registered technician name','Reinforcement details'],
      correct:1,
      explanation:'R = Rodded or vibrated. This identifies the consolidation method used during casting.',
      astmRef:'ASTM C31 §9.1'
    },
    {
      id:'MC-C31-04', topic:'C31', type:'multiple-choice', difficulty:'medium',
      question:'What is the required temperature range for initial curing of concrete cylinders?',
      options:['50–70°F (10–21°C)','60–80°F (16–27°C)','70–90°F (21–32°C)','40–60°F (4–16°C)'],
      correct:1,
      explanation:'ASTM C31 §10.1 specifies 60–80°F (16–27°C) for initial field curing of cylinders.',
      astmRef:'ASTM C31 §10.1'
    },
    {
      id:'MC-C31-05', topic:'C31', type:'multiple-choice', difficulty:'medium',
      question:'When should cylinder molds be removed after casting?',
      options:['6–12 hours','12–20 hours','20–48 hours','48–72 hours'],
      correct:2,
      explanation:'Molds should be removed between 20 and 48 hours after casting.',
      astmRef:'ASTM C31 §10.3'
    },
    {
      id:'MC-C31-06', topic:'C31', type:'multiple-choice', difficulty:'medium',
      question:'What is the maximum time after molding that cylinders must be placed in initial curing conditions?',
      options:['10 minutes','20 minutes','30 minutes','60 minutes'],
      correct:1,
      explanation:'Cylinders must be moved to a 60–80°F curing environment within 20 minutes of molding.',
      astmRef:'ASTM C31 §10.1'
    },
    {
      id:'MC-C31-07', topic:'C31', type:'scenario', difficulty:'hard',
      question:'A technician leaves cylinders in a truck bed on a cold (28°F) night for 6 hours before bringing them inside. What is the likely result?',
      options:['No effect – concrete is frost-resistant','The cylinders may show reduced compressive strength due to freezing damage','The cylinders will be stronger from the cold curing','Only the surface will be affected'],
      correct:1,
      explanation:'Freezing during the initial curing period disrupts cement hydration and expansion of ice crystals damages the microstructure, reducing final compressive strength.',
      astmRef:'ASTM C31 §10.1'
    },
    {
      id:'MC-C31-08', topic:'C31', type:'multiple-choice', difficulty:'easy',
      question:'What are the two standard cylinder sizes for compressive strength testing?',
      options:['3×6 in and 6×12 in','4×8 in and 6×12 in','4×8 in and 8×16 in','6×12 in and 9×18 in'],
      correct:1,
      explanation:'Standard sizes are 4×8 inch and 6×12 inch, both maintaining a 2:1 height-to-diameter ratio.',
      astmRef:'ASTM C31 §5.1'
    },

    // ── CALCULATIONS ──────────────────────────────────────────────────────
    {
      id:'MC-CALC-01', topic:'CALC', type:'multiple-choice', difficulty:'medium',
      question:'A measure has a volume of 0.25 ft³. Filled weight = 42.5 lb, empty weight = 6.0 lb. What is the density?',
      options:['138 lb/ft³','142 lb/ft³','146 lb/ft³','154 lb/ft³'],
      correct:2,
      explanation:'Density = (42.5 – 6.0) / 0.25 = 36.5 / 0.25 = 146 lb/ft³',
      astmRef:'ASTM C138 §10.1'
    },
    {
      id:'MC-CALC-02', topic:'CALC', type:'multiple-choice', difficulty:'medium',
      question:'Total batch weight = 3,900 lb. Density = 148 lb/ft³. What is the yield?',
      options:['24.5 ft³','26.4 ft³','28.0 ft³','30.0 ft³'],
      correct:1,
      explanation:'Yield = 3,900 / 148 = 26.35 ft³ ≈ 26.4 ft³',
      astmRef:'ASTM C138 §11.1'
    },
    {
      id:'MC-CALC-03', topic:'CALC', type:'multiple-choice', difficulty:'medium',
      question:'Theoretical air-free density = 152 lb/ft³. Measured density = 147 lb/ft³. What is the gravimetric air content?',
      options:['2.1%','3.3%','4.5%','5.0%'],
      correct:1,
      explanation:'A = [(152 – 147) / 152] × 100 = [5 / 152] × 100 ≈ 3.3%',
      astmRef:'ASTM C138 §12.1'
    },
    {
      id:'MC-CALC-04', topic:'CALC', type:'multiple-choice', difficulty:'hard',
      question:'Design yield = 27.0 ft³, measured yield = 28.1 ft³. What is the relative yield and what does it indicate?',
      options:[
        'RY = 0.96 – getting less concrete than designed',
        'RY = 1.04 – getting more concrete than designed (mix may be lighter)',
        'RY = 1.04 – getting less concrete than designed',
        'RY = 0.96 – getting more concrete than designed'
      ],
      correct:1,
      explanation:'RY = 28.1 / 27.0 = 1.04. Greater than 1.0 means more volume than designed – could indicate excess water, air, or aggregate.',
      astmRef:'ASTM C138 §11.2'
    },
    {
      id:'MC-CALC-05', topic:'CALC', type:'multiple-choice', difficulty:'hard',
      question:'Cement mass per batch = 564 lb. Measured yield = 27.0 ft³. What is the cement factor?',
      options:['17.2 lb/ft³','20.9 lb/ft³','24.0 lb/ft³','27.0 lb/ft³'],
      correct:1,
      explanation:'Cement Factor = 564 / 27.0 = 20.9 lb/ft³',
      astmRef:'ASTM C138 §11.3'
    },

    // ── EQUIPMENT ──────────────────────────────────────────────────────────
    {
      id:'MC-EQUIP-01', topic:'EQUIP', type:'multiple-choice', difficulty:'medium',
      question:'What type and approximate weight of mallet is required for consolidation in ASTM C138?',
      options:['Steel hammer, 2.0 lb','Rubber or rawhide mallet, 1.25 lb','Wooden mallet, 2.5 lb','Plastic mallet, 0.5 lb'],
      correct:1,
      explanation:'A rubber or rawhide mallet of approximately 1.25 lb is required to avoid damaging the concrete or container.',
      astmRef:'ASTM C138 §5.3'
    },
    {
      id:'MC-EQUIP-02', topic:'EQUIP', type:'multiple-choice', difficulty:'easy',
      question:'The tamping rod used in concrete tests must have which type of tip?',
      options:['Pointed','Flat','Hemispherical (rounded)','Threaded'],
      correct:2,
      explanation:'The rod must have a rounded, hemispherical tip of the same diameter as the rod to prevent damaging the concrete.',
      astmRef:'ASTM C143 §5.2'
    },
    {
      id:'MC-EQUIP-03', topic:'EQUIP', type:'multiple-choice', difficulty:'medium',
      question:'Which component on the pressure air meter is used to flush air from the system before testing?',
      options:['Pressure gauge','Air release valve','Petcocks (bleed valves)','Aggregate correction tube'],
      correct:2,
      explanation:'Petcocks allow water to be injected and air to escape from the connecting passages before the test.',
      astmRef:'ASTM C231 §9.3'
    },

    // ── EXAM SCENARIOS ─────────────────────────────────────────────────────
    {
      id:'MC-EXAM-01', topic:'EXAM', type:'scenario', difficulty:'medium',
      question:'A technician waits 20 minutes after obtaining the composite sample to start the slump test. What rule was violated?',
      options:['No rule was violated','The 15-minute cylinder rule','The 5-minute slump/temp/air start rule','The 10% discharge rule'],
      correct:2,
      explanation:'ASTM C172 §9.1 requires slump, temperature, and air content tests to BEGIN within 5 minutes of obtaining the final portion.',
      astmRef:'ASTM C172 §9.1'
    },
    {
      id:'MC-EXAM-02', topic:'EXAM', type:'scenario', difficulty:'medium',
      question:'Which of the following would AUTOMATICALLY invalidate a slump test?',
      options:['Slump reads zero inches','Concrete temperature is 88°F','Base plate shifts during rodding','Rod used was 5/8 inch diameter'],
      correct:2,
      explanation:'A shifting base plate makes the test invalid. Zero slump, high temperature, and correct rod size are not automatic failures.',
      astmRef:'ASTM C143 §7.3'
    },
    {
      id:'MC-EXAM-03', topic:'EXAM', type:'scenario', difficulty:'hard',
      question:'A technician performs ASTM C231 on concrete made with expanded shale lightweight aggregate. The meter reads 6.5%. What is the most significant problem?',
      options:[
        'The reading of 6.5% is too high for structural concrete',
        'The pressure method should not be used for lightweight aggregate; use ASTM C173 instead',
        'The aggregate correction factor was not applied',
        'The test should have been done within 5 minutes'
      ],
      correct:1,
      explanation:'ASTM C231 should not be used for lightweight aggregate concrete. The porous aggregate absorbs pressure, making the reading unreliable. ASTM C173 must be used.',
      astmRef:'ASTM C231 §1.3'
    },
    {
      id:'MC-EXAM-04', topic:'EXAM', type:'scenario', difficulty:'hard',
      question:'"What did the technician do wrong?" – The technician samples concrete at 5% of discharge, 50%, and 85%. All portions are combined within 4 minutes and remixed.',
      options:[
        'The 85% sample is outside the allowable range',
        'Four minutes is too slow; must be within 2 minutes',
        'The 5% sample violates the 10% minimum rule',
        'Three portions are not allowed; only 2 are permitted'
      ],
      correct:2,
      explanation:'Sampling before 10% has discharged violates ASTM C172 §6.1. The 5% sample is outside the allowable 10–90% window.',
      astmRef:'ASTM C172 §6.1'
    },
    {
      id:'MC-EXAM-05', topic:'EXAM', type:'multiple-choice', difficulty:'medium',
      question:'Which ASTM standard covers making and curing concrete test specimens in the field?',
      options:['ASTM C138','ASTM C143','ASTM C31','ASTM C172'],
      correct:2,
      explanation:'ASTM C31 covers the procedures for making and curing concrete test specimens in the field.',
      astmRef:'ASTM C31'
    },
    {
      id:'MC-EXAM-06', topic:'EXAM', type:'multiple-choice', difficulty:'medium',
      question:'Which ASTM standard covers the sampling of fresh concrete?',
      options:['ASTM C31','ASTM C138','ASTM C143','ASTM C172'],
      correct:3,
      explanation:'ASTM C172 covers the practice for sampling freshly mixed concrete.',
      astmRef:'ASTM C172'
    },
    {
      id:'MC-EXAM-07', topic:'EXAM', type:'multiple-choice', difficulty:'easy',
      question:'Which ASTM standard covers the slump test for consistency of fresh concrete?',
      options:['ASTM C138','ASTM C143','ASTM C173','ASTM C231'],
      correct:1,
      explanation:'ASTM C143 is the test method for slump of hydraulic-cement concrete.',
      astmRef:'ASTM C143'
    },
    {
      id:'MC-EXAM-08', topic:'EXAM', type:'multiple-choice', difficulty:'easy',
      question:'Which ASTM standard covers the unit weight, yield, and gravimetric air content of concrete?',
      options:['ASTM C31','ASTM C138','ASTM C173','ASTM C231'],
      correct:1,
      explanation:'ASTM C138 covers unit weight, yield, and gravimetric air content of concrete.',
      astmRef:'ASTM C138'
    },
    {
      id:'MC-EXAM-09', topic:'EXAM', type:'multiple-choice', difficulty:'easy',
      question:'Which ASTM standard covers air content by the pressure method?',
      options:['ASTM C138','ASTM C143','ASTM C173','ASTM C231'],
      correct:3,
      explanation:'ASTM C231 covers air content of freshly mixed concrete by the pressure method.',
      astmRef:'ASTM C231'
    },
    {
      id:'MC-EXAM-10', topic:'EXAM', type:'multiple-choice', difficulty:'easy',
      question:'Which ASTM standard covers air content by the volumetric method?',
      options:['ASTM C138','ASTM C143','ASTM C173','ASTM C231'],
      correct:2,
      explanation:'ASTM C173 covers air content of freshly mixed concrete by the volumetric method.',
      astmRef:'ASTM C173'
    }
  ],

  // ─────────────────────────────────────────────────────────────────────────
  // MATCHING PAIRS
  // ─────────────────────────────────────────────────────────────────────────
  matching: [
    // Timing Rules
    { id:'M-001', topic:'C172', term:'Maximum time to obtain composite sample portions', definition:'5 minutes' },
    { id:'M-002', topic:'C172', term:'Earliest allowable sampling point in discharge', definition:'10% discharged' },
    { id:'M-003', topic:'C172', term:'Latest allowable sampling point in discharge', definition:'90% discharged' },
    { id:'M-004', topic:'C172', term:'Maximum time to START slump/temp/air after sampling', definition:'5 minutes' },
    { id:'M-005', topic:'C172', term:'Maximum time to START cylinder molding after sampling', definition:'15 minutes' },
    // Slump Cone Dimensions
    { id:'M-006', topic:'C143', term:'Slump cone top (small end) diameter', definition:'4 inches (102 mm)' },
    { id:'M-007', topic:'C143', term:'Slump cone bottom (large end) diameter', definition:'8 inches (203 mm)' },
    { id:'M-008', topic:'C143', term:'Slump cone height', definition:'12 inches (305 mm)' },
    { id:'M-009', topic:'C143', term:'Time to lift the slump cone', definition:'5 ± 2 seconds' },
    { id:'M-010', topic:'C143', term:'Rodding strokes per layer in slump test', definition:'25 strokes' },
    // Rod Dimensions
    { id:'M-011', topic:'EQUIP', term:'Tamping rod diameter', definition:'5/8 inch (16 mm)' },
    { id:'M-012', topic:'EQUIP', term:'Tamping rod length', definition:'24 inches (600 mm)' },
    { id:'M-013', topic:'EQUIP', term:'Tamping rod tip shape', definition:'Hemispherical (rounded)' },
    { id:'M-014', topic:'EQUIP', term:'Mallet type for C138/C231', definition:'Rubber or rawhide' },
    { id:'M-015', topic:'EQUIP', term:'Approximate mallet weight', definition:'1.25 lb (0.6 kg)' },
    // Temperature
    { id:'M-016', topic:'C1064', term:'Minimum thermometer immersion depth', definition:'3 inches (75 mm)' },
    { id:'M-017', topic:'C1064', term:'Minimum time thermometer stays in concrete', definition:'2 minutes (or until stable)' },
    { id:'M-018', topic:'C1064', term:'Required thermometer accuracy', definition:'±1°C (±2°F)' },
    { id:'M-019', topic:'C1064', term:'Maximum thermometer graduation size', definition:'0.5°C (1°F)' },
    // C138 Formulas
    { id:'M-020', topic:'C138', term:'Formula: Density of concrete', definition:'(Filled mass – Empty mass) ÷ Volume' },
    { id:'M-021', topic:'C138', term:'Formula: Yield', definition:'Total batch mass ÷ Density' },
    { id:'M-022', topic:'C138', term:'Formula: Relative Yield', definition:'Measured Yield ÷ Design Yield' },
    { id:'M-023', topic:'C138', term:'Formula: Gravimetric Air Content', definition:'[(T – D) ÷ T] × 100' },
    { id:'M-024', topic:'C138', term:'Formula: Cement Factor', definition:'Cement mass ÷ Yield' },
    { id:'M-025', topic:'C138', term:'Minimum strike-off plate thickness', definition:'1/4 inch (6 mm)' },
    // C231
    { id:'M-026', topic:'C231', term:'Purpose of petcocks on air meter', definition:'Flush trapped air from water connections' },
    { id:'M-027', topic:'C231', term:'Action after pressurizing air meter', definition:'Tilt and roll meter ~45° in several directions' },
    { id:'M-028', topic:'C231', term:'Aggregate correction factor – applied how?', definition:'Subtracted from meter reading' },
    { id:'M-029', topic:'C231', term:'Concrete type that invalidates C231', definition:'Lightweight or porous aggregate concrete' },
    // C173
    { id:'M-030', topic:'C173', term:'Purpose of isopropyl alcohol in C173', definition:'Break foam, allow accurate liquid level reading' },
    { id:'M-031', topic:'C173', term:'Where to read meniscus in C173', definition:'Bottom of the curved meniscus' },
    { id:'M-032', topic:'C173', term:'Sign that C173 agitation is complete', definition:'Liquid level stable on successive readings' },
    // C31
    { id:'M-033', topic:'C31', term:'Layers required for 6×12 inch cylinders', definition:'3 equal layers' },
    { id:'M-034', topic:'C31', term:'Layers required for 4×8 inch cylinders', definition:'2 equal layers' },
    { id:'M-035', topic:'C31', term:'Initial field curing temperature range', definition:'60–80°F (16–27°C)' },
    { id:'M-036', topic:'C31', term:'When to remove cylinder molds', definition:'20–48 hours after casting' },
    { id:'M-037', topic:'C31', term:'SCREW – "S"', definition:'Sample identification number' },
    { id:'M-038', topic:'C31', term:'SCREW – "C"', definition:'Cast date and time' },
    { id:'M-039', topic:'C31', term:'SCREW – "R"', definition:'Rodded or vibrated (consolidation method)' },
    { id:'M-040', topic:'C31', term:'SCREW – "E"', definition:'Engineer or project information' },
    { id:'M-041', topic:'C31', term:'SCREW – "W"', definition:'Water added at the job site' },
    // ASTM Standards
    { id:'M-042', topic:'EXAM', term:'ASTM C172', definition:'Sampling Fresh Concrete' },
    { id:'M-043', topic:'EXAM', term:'ASTM C143', definition:'Slump Test for Consistency' },
    { id:'M-044', topic:'EXAM', term:'ASTM C1064', definition:'Temperature of Freshly Mixed Concrete' },
    { id:'M-045', topic:'EXAM', term:'ASTM C138', definition:'Unit Weight, Yield, and Gravimetric Air Content' },
    { id:'M-046', topic:'EXAM', term:'ASTM C231', definition:'Air Content by Pressure Method' },
    { id:'M-047', topic:'EXAM', term:'ASTM C173', definition:'Air Content by Volumetric Method' },
    { id:'M-048', topic:'EXAM', term:'ASTM C31', definition:'Making and Curing Test Specimens in the Field' }
  ]
};

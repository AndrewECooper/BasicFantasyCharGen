class BasicFantasyCharGenerator {
    constructor() {
        this.name = "";
        this.switchPrimary = false;
        this.abilityBonuses = [0,0,0,-3,-2,-2,-1,-1,-1,0,0,0,0,1,1,1,2,2,3]; 
        this.classes = {
            None: {
                name: "Not Set",
                minAbilities: [],
                hitDie: 0,
                spells: ["None","None","None","None","None","None","None","None","None","None","None","None","None","None","None","None","None","None","None","None"],
                thiefSkills: {
                    openLocks: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    removeTraps: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    pickPockets: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    moveSilently: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    climbWalls: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    hide: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    listen: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
                },
                attackBonus: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                savingThrows: {
                    deathRay: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    magicWands: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    paralysis: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    dragonBreath: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    spells: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
                },
                turnUndead: {
                    skeleton: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    zombie: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    ghoul: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    wight: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    wraith: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    mummy: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    spectre: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    vampire: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    ghost: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"]
                }
            },
            Fighter: {
                name: "Fighter",
                minAbilities: {"Strength": 9},
                hitDie: 8,
                spells: ["None","None","None","None","None","None","None","None","None","None","None","None","None","None","None","None","None","None","None","None"],
                thiefSkills: {
                    openLocks: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    removeTraps: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    pickPockets: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    moveSilently: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    climbWalls: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    hide: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    listen: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
                },
                attackBonus: [0,1,2,2,3,4,4,5,6,6,6,7,7,8,8,8,9,9,10,10,10],
                savingThrows: {
                    deathRay: [12,12,11,11,11,11,10,10,9,9,9,9,8,8,7,7,7,7,6,6,5],
                    magicWands: [13,13,12,12,11,11,11,11,10,10,9,9,9,9,8,8,7,7,7,7,6],
                    paralysis: [14,14,14,14,13,13,12,12,12,12,11,11,10,10,10,10,9,9,8,8,8],
                    dragonBreath: [15,15,15,15,14,14,14,14,13,13,12,12,12,12,11,11,10,10,10,10,9],
                    spells: [17,17,16,16,15,15,15,15,14,14,13,13,13,13,12,12,11,11,11,11,10]
                },
                turnUndead: {
                    skeleton: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    zombie: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    ghoul: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    wight: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    wraith: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    mummy: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    spectre: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    vampire: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    ghost: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"]
                }
            },
            Mage: {
                name: "Mage",
                minAbilities: {"Intelligence": 9},
                hitDie: 4,
                spells: [
                    "None",
                    "1","2","2/1","2/2","2/2/1","3/2/2",
                    "3/2/2/1","3/3/2/2","3/3/2/2/1","4/3/3/2/2",
                    "4/4/3/2/2/1","4/4/3/3/2/2","4/4/4/3/2/2",
                    "4/4/4/3/3/2","5/4/4/3/3/2","5/5/4/3/3/2",
                    "5/5/4/4/3/3","6/5/4/4/3/3","6/5/5/4/3/3",
                    "6/5/5/4/4/3"
                ],
                thiefSkills: {
                    openLocks: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    removeTraps: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    pickPockets: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    moveSilently: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    climbWalls: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    hide: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    listen: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
                },
                attackBonus: [0,1,1,1,2,2,3,3,3,4,4,4,4,5,5,5,6,6,6,7,7],
                savingThrows: {
                    deathRay: [0,13,13,13,12,12,12,12,11,11,11,11,10,10,10,10,9,9,9,9,8],
                    magicWands: [0,14,14,14,13,13,12,12,11,11,10,10,10,10,9,9,8,8,7,7,6],
                    paralysis: [0,13,13,13,12,12,11,11,10,10,9,9,9,9,8,8,7,7,6,6,5],
                    dragonBreath: [0,16,15,15,15,15,14,14,14,14,13,13,13,13,12,12,12,12,11,11,11],
                    spells: [0,15,14,14,13,13,13,13,12,12,11,11,11,11,10,10,9,9,9,9,8]
                },
                turnUndead: {
                    skeleton: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    zombie: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    ghoul: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    wight: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    wraith: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    mummy: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    spectre: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    vampire: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    ghost: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"]
                }
            },
            Thief: {
                name: "Thief",
                hitDie: 6,
                minAbilities: {"Dexterity": 9},
                spells: ["None","None","None","None","None","None","None","None","None","None","None","None","None","None","None","None","None","None","None","None"],
                thiefSkills: {
                    openLocks: [0,25,30,35,40,45,50,55,60,65,68,71,74,77,80,83,84,85,86,87,88],
                    removeTraps: [0,20,25,30,35,40,45,50,55,60,63,66,69,72,75,78,79,80,81,82,83],
                    pickPockets: [0,30,35,40,45,50,55,60,65,70,74,78,82,86,90,94,95,96,97,98,99],
                    moveSilently: [0,25,30,35,40,45,50,55,60,65,68,71,74,77,80,83,85,87,89,91,93],
                    climbWalls: [0,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99],
                    hide: [0,10,15,20,25,30,35,40,45,50,53,56,59,62,65,68,69,70,71,72,73],
                    listen: [0,30,34,38,42,46,50,54,58,62,65,68,71,74,77,80,83,86,89,92,95]
                },
                attackBonus: [0,1,1,2,2,3,3,4,4,5,5,5,6,6,6,7,7,7,8,8,8],
                savingThrows: {
                    deathRay: [0,13,12,12,11,11,11,11,10,10,9,9,9,9,8,8,7,7,7,7,6],
                    magicWands: [0,14,14,14,13,13,13,13,12,12,12,12,10,10,10,10,9,9,9,9,8],
                    paralysis: [0,13,12,12,12,12,11,11,11,11,10,10,10,10,9,9,9,9,8,8,8],
                    dragonBreath: [0,16,15,15,14,14,13,13,12,12,11,11,10,10,9,9,8,8,7,7,6],
                    spells: [0,15,14,14,13,13,13,13,12,12,11,11,11,11,10,10,9,9,9,9,8]
                },
                turnUndead: {
                    skeleton: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    zombie: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    ghoul: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    wight: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    wraith: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    mummy: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    spectre: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    vampire: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    ghost: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"]
                }
            },
            Druid: {
                name: "Druid",
                minAbilities: {"Wisdom": 9, "Charisma": 9},
                hitDie: 6,
                specialAbilities: [
                    {level: 1, text: "May only wear non-metal armor and use non-metal shields."},
                    {level: 1, text: "Weapons: club, sickle, dart, spear, dagger, scimitar, sling, staff, shortbow."},
                    {level: 1, text: "Speaks Druidic, a secret language known only to other druids."},
                    {level: 2, text: "Casts druid spells (as Cleric progression, starting 2nd level)."},
                    {level: 2, text: "Control Animals (as Cleric's Turn Undead, against animals by HD)."},
                    {level: 3, text: "Identify plants, animals, and clean water without error."},
                    {level: 3, text: "Move through natural overgrowth at normal rate, leaving no trace (pass without trace)."}
                ],
                spells: [
                    "None", "None",
                    "1","2","2/1","2/2","2/2/1","3/2/2",
                    "3/2/2/1","3/3/2/2","3/3/2/2/1","4/3/3/2/2",
                    "4/4/3/2/2/1","4/4/3/3/2/2","4/4/4/3/2/2",
                    "4/4/4/3/3/2","5/4/4/3/3/2","5/5/4/3/3/2",
                    "5/5/4/4/3/3","6/5/4/4/3/3","6/5/5/4/3/3"
                ],
                thiefSkills: {
                    openLocks: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    removeTraps: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    pickPockets: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    moveSilently: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    climbWalls: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    hide: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    listen: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
                },
                attackBonus: [0,1,1,2,2,3,3,4,4,5,5,5,6,6,6,7,7,7,8,8,8],
                savingThrows: {
                    deathRay: [0,11,10,10,9,9,9,9,8,8,8,8,7,7,7,7,6,6,6,6,5],
                    magicWands: [0,12,11,11,10,10,10,10,9,9,9,9,8,8,8,8,7,7,7,7,6],
                    paralysis: [0,14,13,13,13,13,12,12,12,12,11,11,11,11,10,10,10,10,9,9,9],
                    dragonBreath: [0,16,15,15,15,15,14,14,14,14,13,13,13,13,12,12,12,12,11,11,11],
                    spells: [0,15,14,14,14,14,13,13,13,13,12,12,12,12,11,11,11,11,10,10,10]
                },
                turnUndead: {
                    skeleton: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    zombie: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    ghoul: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    wight: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    wraith: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    mummy: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    spectre: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    vampire: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    ghost: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"]
                },
                controlAnimals: {
                    hd0:  ["No",   9,   7,   5,   3,   2, "I", "I", "I", "C", "C", "C", "C", "C", "C", "C", "C", "C", "C", "C", "C"],
                    hd1:  ["No",  13,  11,   9,   7,   5,   3,   2, "I", "I", "I", "C", "C", "C", "C", "C", "C", "C", "C", "C", "C"],
                    hd2:  ["No",  17,  15,  13,  11,   9,   7,   5,   3,   2, "I", "I", "I", "C", "C", "C", "C", "C", "C", "C", "C"],
                    hd3:  ["No",  19,  18,  17,  15,  13,  11,   9,   7,   5,   3,   2, "I", "I", "I", "C", "C", "C", "C", "C", "C"],
                    hd4:  ["No","No",  20,  19,  18,  17,  15,  13,  11,   9,   7,   5,   3,   2, "I", "I", "I", "C", "C", "C", "C"],
                    hd5:  ["No","No","No","No",  20,  19,  18,  17,  15,  13,  11,   9,   7,   5,   3,   2, "C", "C", "C", "B", "B"],
                    hd6:  ["No","No","No","No","No","No",  20,  19,  18,  17,  15,  13,  11,   9,   7,   5,   3,   2, "C", "C", "C"],
                    hd7:  ["No","No","No","No","No","No","No","No",  20,  19,  18,  17,  15,  13,  11,   9,   7,   5,   3,   2, "C"],
                    hd8:  ["No","No","No","No","No","No","No","No","No","No",  20,  19,  18,  17,  15,  13,  11,   9,   7,   5,   3],
                    hd9:  ["No","No","No","No","No","No","No","No","No","No","No","No",  20,  19,  18,  17,  15,  13,  11,   9,   7],
                    hd10: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No",  20,  19,  18,  17,  15,  13,  11]
                }
            },
            Cleric: {
                name: "Cleric",
                minAbilities: {"Wisdom": 9},
                hitDie: 6,
                spells: [
                    "None", "None",
                    "1","2","2/1","2/2","2/2/1","3/2/2",
                    "3/2/2/1","3/3/2/2","3/3/2/2/1","4/3/3/2/2",
                    "4/4/3/2/2/1","4/4/3/3/2/2","4/4/4/3/2/2",
                    "4/4/4/3/3/2","5/4/4/3/3/2","5/5/4/3/3/2",
                    "5/5/4/4/3/3","6/5/4/4/3/3","6/5/5/4/3/3"
                ],
                thiefSkills: {
                    openLocks: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    removeTraps: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    pickPockets: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    moveSilently: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    climbWalls: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    hide: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    listen: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
                },
                attackBonus: [0,1,1,2,2,3,3,4,4,5,5,5,6,6,6,7,7,7,8,8,8],
                savingThrows: {
                    deathRay: [0,11,10,10,9,9,9,9,8,8,8,8,7,7,7,7,6,6,6,6,5],
                    magicWands: [0,12,11,11,10,10,10,10,9,9,9,9,8,8,8,8,7,7,7,7,6],
                    paralysis: [0,14,13,13,13,13,12,12,12,12,11,11,11,11,10,10,10,10,9,9,9],
                    dragonBreath: [0,16,15,15,15,15,14,14,14,14,13,13,13,13,12,12,12,12,11,11,11],
                    spells: [0,15,14,14,14,14,13,13,13,13,12,12,12,12,11,11,11,11,10,10,10]
                },
                turnUndead: {
                    skeleton: ["No",13,11,9,7,5,3,2,"T","T","T","D","D","D","D","D","D","D","D","D","D"],
                    zombie: ["No",17,15,13,11,9,7,5,3,2,"T","T","T","D","D","D","D","D","D","D","D"],
                    ghoul: ["No",19,18,17,15,13,11,9,7,5,3,2,"T","T","D","D","D","D","D","D","D"],
                    wight: ["No","No",20,19,18,17,15,13,11,9,7,5,3,2,"T","T","T","D","D","D","D"],
                    wraith: ["No","No","No","No",20,19,18,17,15,13,11,9,7,5,3,2,"T","T","T","D","D"],
                    mummy: ["No","No","No","No","No","No",20,19,18,17,15,13,11,9,7,5,3,2,"T","T","T"],
                    spectre: ["No","No","No","No","No","No","No","No",20,19,18,17,15,13,11,9,7,5,3,2,"T"],
                    vampire: ["No","No","No","No","No","No","No","No","No","No",20,19,18,17,15,13,11,9,7,5,3],
                    ghost: ["No","No","No","No","No","No","No","No","No","No","No","No",20,19,18,17,15,13,11,9,7]
                }
            },
            FighterMage: {
                name: "FighterMage",
                minAbilities: {"Strength": 9, "Intelligence": 9},
                hitDie: 8,
                spells: [
                    "None",
                    "1","2","2/1","2/2","2/2/1","3/2/2",
                    "3/2/2/1","3/3/2/2","3/3/2/2/1","4/3/3/2/2",
                    "4/4/3/2/2/1","4/4/3/3/2/2","4/4/4/3/2/2",
                    "4/4/4/3/3/2","5/4/4/3/3/2","5/5/4/3/3/2",
                    "5/5/4/4/3/3","6/5/4/4/3/3","6/5/5/4/3/3",
                    "6/5/5/4/4/3"
                ],
                thiefSkills: {
                    openLocks: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    removeTraps: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    pickPockets: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    moveSilently: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    climbWalls: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    hide: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                    listen: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
                },
                attackBonus: [0,1,2,2,3,4,4,5,6,6,6,7,7,8,8,8,9,9,10,10,10],
                savingThrows: {
                    deathRay: [0,12,11,11,11,11,10,10,9,9,9,9,8,8,7,7,7,7,6,6,5],
                    magicWands: [13,13,12,12,11,11,11,11,10,10,9,9,9,9,8,8,7,7,7,7,6],
                    paralysis: [0,13,13,13,12,12,11,11,10,10,9,9,9,9,8,8,7,7,6,6,5],
                    dragonBreath: [15,15,15,15,14,14,14,14,13,13,12,12,12,12,11,11,10,10,10,10,9],
                    spells: [0,15,14,14,13,13,13,13,12,12,11,11,11,11,10,10,9,9,9,9,8]
                },
                turnUndead: {
                    skeleton: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    zombie: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    ghoul: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    wight: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    wraith: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    mummy: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    spectre: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    vampire: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    ghost: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"]
                }
            },
            MageThief: {
                name: "MageThief",
                minAbilities: {"Intelligence": 9, "Dexterity": 9},
                hitDie: 6,
                spells: [
                    "None",
                    "1","2","2/1","2/2","2/2/1","3/2/2",
                    "3/2/2/1","3/3/2/2","3/3/2/2/1","4/3/3/2/2",
                    "4/4/3/2/2/1","4/4/3/3/2/2","4/4/4/3/2/2",
                    "4/4/4/3/3/2","5/4/4/3/3/2","5/5/4/3/3/2",
                    "5/5/4/4/3/3","6/5/4/4/3/3","6/5/5/4/3/3",
                    "6/5/5/4/4/3"
                ],
                thiefSkills: {
                    openLocks: [0,25,30,35,40,45,50,55,60,65,68,71,74,77,80,83,84,85,86,87,88],
                    removeTraps: [0,20,25,30,35,40,45,50,55,60,63,66,69,72,75,78,79,80,81,82,83],
                    pickPockets: [0,30,35,40,45,50,55,60,65,70,74,78,82,86,90,94,95,96,97,98,99],
                    moveSilently: [0,25,30,35,40,45,50,55,60,65,68,71,74,77,80,83,85,87,89,91,93],
                    climbWalls: [0,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99],
                    hide: [0,10,15,20,25,30,35,40,45,50,53,56,59,62,65,68,69,70,71,72,73],
                    listen: [0,30,34,38,42,46,50,54,58,62,65,68,71,74,77,80,83,86,89,92,95]
                },
                attackBonus: [0,1,1,2,2,3,3,4,4,5,5,5,6,6,6,7,7,7,8,8,8],
                savingThrows: {
                    deathRay: [0,13,12,12,11,11,11,11,10,10,9,9,9,9,8,8,7,7,7,7,6],
                    magicWands: [0,14,14,14,13,13,12,12,11,11,10,10,10,10,9,9,8,8,7,7,6],
                    paralysis: [0,13,12,12,12,12,11,11,10,10,9,9,9,9,8,8,7,7,6,6,5],
                    dragonBreath: [0,16,15,15,14,14,13,13,12,12,11,11,10,10,9,9,8,8,7,7,6],
                    spells: [0,15,14,14,13,13,13,13,12,12,11,11,11,11,10,10,9,9,9,9,8]
                },
                turnUndead: {
                    skeleton: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    zombie: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    ghoul: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    wight: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    wraith: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    mummy: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    spectre: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    vampire: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"],
                    ghost: ["No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No","No"]
                }
            }
        };

        this.races = {
            Human: {
                specialAbilities: [
                    "+10% experience point bonus."
                ],
                allowedClasses: ["Fighter", "Mage", "Thief", "Cleric", "Druid"]
            },
            Dwarf: {
                specialAbilities: [
                    "Darkvision 60'",
                    "Detect slanting passages, traps, shifting walls and new construction on a roll of 1-2 on 1d6"
                ],
                allowedClasses: ["Fighter", "Thief", "Cleric"]
            },
            Elf: {
                specialAbilities: [
                    "Darkvision 60'",
                    "Find secret doors more often than normal (1-2 on 1d6).",
                    "Find secret doors on cursory look (1 on 1d6).",
                    "Immune to paralyzing attack of ghouls.",
                    "Reduce surprise chance by 1 in 1d6."
                ],
                allowedClasses: ["Fighter", "Mage", "Thief", "Cleric", "FighterMage", "MageThief"]
            },
            Halfling: {
                specialAbilities: [
                    "+1 Attack Bonus with ranged weapons.",
                    "+2 AC vs larger than man-sized creatures.",
                    "+1 initiative.",
                    "90% hide in forest terrain. 70% hide elsewhere."
                ],
                allowedClasses: ["Fighter", "Thief", "Cleric"]
            }
        };
        
        this.class = this.classes["Fighter"];
        this.level = 0;
        this.race = "Human";
        this.baseAttackBonus = 0;
        this.hitDieType = 0;
        this.hitPoints = 0;
        this.spells = "None";
        this.specialAbilities = [];
        this.startingGold = 0;
        this.setThiefSkills();
        
        this.attributes = {
            Strength: {score: 10, bonus: 0},
            Dexterity: {score: 10, bonus: 0},
            Constitution: {score: 10, bonus: 0},
            Intelligence: {score: 10, bonus: 0},
            Wisdom: {score: 10, bonus: 0},
            Charisma: {score: 10, bonus: 0}
        };
        
        this.savingThrows = {
            deathRay: 0,
            magicWands: 0,
            paralysis: 0,
            dragonBreath: 0,
            spells: 0
        };
        
        this.turnUndead = {
            skeleton: "No",
            zombie: "No",
            ghoul: "No",
            wight: "No",
            wraith: "No",
            mummy: "No",
            spectre: "No",
            vampire: "No",
            ghost: "No"
        };

        this.controlAnimals = {
            hd0: "No", hd1: "No", hd2: "No", hd3: "No", hd4: "No",
            hd5: "No", hd6: "No", hd7: "No", hd8: "No", hd9: "No", hd10: "No"
        };
    }

    swapAttributes(attr1, attr2) {
        if (attr1 === attr2) return;
        if (!(attr1 in this.attributes) || !(attr2 in this.attributes)) return;
        const tmp = this.attributes[attr1];
        this.attributes[attr1] = this.attributes[attr2];
        this.attributes[attr2] = tmp;
        this.calculateInfo(false);
    }

    setSwitchPrimary(value) {
        this.switchPrimary = value;
        if (this.switchPrimary) this.switchPrimaryAttribute();
    }

    switchPrimaryAttribute() {
        let sorted = Object.keys(this.attributes)
            .map(attr => ({ key: attr, value: this.attributes[attr] }))
            .sort((a, b) => b.value.score - a.value.score);

        switch(this.class.name) {
            case "Fighter":
                if (sorted[0].key != "Strength") this.switchScores("Strength", sorted[0]);
                break;
            case "Mage":
                if (sorted[0].key != "Intelligence") this.switchScores("Intelligence", sorted[0]);
                break;
            case "Thief":
                if (sorted[0].key != "Dexterity") this.switchScores("Dexterity", sorted[0]);
                break;
            case "Cleric":
                if (sorted[0].key != "Wisdom") this.switchScores("Wisdom", sorted[0]);
                break;
            case "Druid":
                if (sorted[0].key != "Wisdom") this.switchScores("Wisdom", sorted[0]);
                break;
        }
    }

    switchScores(firstScoreName, secondScore) {
        const tmp = this.attributes[firstScoreName];
        this.attributes[firstScoreName] = secondScore.value;
        this.attributes[secondScore.key] = tmp;
    }


    setClass(className) {
        if (this.classAllowed(className) === false && !this.switchPrimary) return false;
        
        this.class = this.classes[className];
        
        this.calculateInfo();
        this.classChanged();
    }
    
    classChanged() {
        //Do stuff here.
    }
    
    setLevel(level) {
        if (level >= 0 && level <= 20) {
            this.level = level;
        } else {
            this.level = 0;
        }
        this.calculateInfo();
        this.levelChanged();
    }
    
    levelChanged() {
        //Do stuff here.
    }
    
    setRace(race) {
        if (!(race in this.races)) return;
        if (this.races[race].allowedClasses.indexOf(this.class.name) === -1) return;

        this.race = race;
        this.setSpecialAbilities();
        this.determineHitDieType();
        this.raceChanged();
    }

    setSpecialAbilities() {
        const raceAbilities = this.races[this.race].specialAbilities;
        const classAbilities = (this.class.specialAbilities || [])
            .filter(a => a.level <= this.level)
            .map(a => a.text);
        this.specialAbilities = raceAbilities.concat(classAbilities);
    }
    
    raceChanged() {
        //Do stuff here.
    }
    
    calculateInfo(rerollHitPoints = true) {
        this.determineHitDieType();
        if (rerollHitPoints) {
            this.hitPoints = this.rollHitPoints();
        }
        this.setSpells();
        this.setThiefSkills();
        this.setBaseAttackBonus();
        this.setSavingThrows();
        this.setTurnUndead();
        this.setControlAnimals();
        this.setSpecialAbilities();
    }
    
    classAllowed(className) {
        if (!(className in this.classes)) return false;

        for (const attr in this.classes[className].minAbilities) {
            if (this.attributes[attr].score < this.classes[className].minAbilities[attr]) return false;
        }

        if (this.races[this.race].allowedClasses.indexOf(className) === -1) return false;

        return true;
    }
            
    abilityAllowed (attr, score) {
        if (attr in this.class.minAbilities) {
            if (score < this.class.minAbilities[attr]) return false;
        }
        
        return true;
    }
    
    determineHitDieType() {
        this.hitDieType = this.class.hitDie;
        if (this.race === "Elf" || this.race === "Halfling") {
            if(this.hitDieType > 6) this.hitDieType = 6;
        }
    }
    
    setBaseAttackBonus() {
        this.baseAttackBonus = this.class.attackBonus[this.level];
    }
    
    setThiefSkills() {
        this.thiefSkills = {
            openLocks: this.class.thiefSkills.openLocks[this.level],
            removeTraps: this.class.thiefSkills.removeTraps[this.level],
            pickPockets: this.class.thiefSkills.pickPockets[this.level],
            moveSilently: this.class.thiefSkills.moveSilently[this.level],
            climbWalls: this.class.thiefSkills.climbWalls[this.level],
            hide: this.class.thiefSkills.hide[this.level],
            listen: this.class.thiefSkills.listen[this.level]
        };
    }
    
    setSavingThrows() {
        this.savingThrows.deathRay = this.class.savingThrows.deathRay[this.level];
        this.savingThrows.magicWands = this.class.savingThrows.magicWands[this.level];
        this.savingThrows.paralysis = this.class.savingThrows.paralysis[this.level];
        this.savingThrows.dragonBreath = this.class.savingThrows.dragonBreath[this.level];
        this.savingThrows.spells = this.class.savingThrows.spells[this.level];
    }
            
    setTurnUndead() {
        this.turnUndead.skeleton = this.class.turnUndead.skeleton[this.level];
        this.turnUndead.zombie = this.class.turnUndead.zombie[this.level];
        this.turnUndead.ghoul = this.class.turnUndead.ghoul[this.level];
        this.turnUndead.wight = this.class.turnUndead.wight[this.level];
        this.turnUndead.wraith = this.class.turnUndead.wraith[this.level];
        this.turnUndead.mummy = this.class.turnUndead.mummy[this.level];
        this.turnUndead.spectre = this.class.turnUndead.spectre[this.level];
        this.turnUndead.vampire = this.class.turnUndead.vampire[this.level];
        this.turnUndead.ghost = this.class.turnUndead.ghost[this.level];
    }

    setControlAnimals() {
        const table = this.class.controlAnimals;
        for (const hd of ["hd0","hd1","hd2","hd3","hd4","hd5","hd6","hd7","hd8","hd9","hd10"]) {
            this.controlAnimals[hd] = table ? table[hd][this.level] : "No";
        }
    }
            
    setSpells() {
        this.spells = this.class.spells[this.level];
    }
    
    rerollHitPoints() {
        this.hitPoints = this.rollHitPoints();
    }

    rollHitPoints() {
        let value = 0;
        for (let x = 1; x <= this.level; ++x) {
            let tmp = this.rollDie(this.hitDieType) + this.attributes.Constitution.bonus;
            if (tmp < 1) tmp = 1;
            value += tmp;
        }
        return value;
    }
    
    getTotalHP() {
        return this.hitPoints;
    }
    
    setAttribute(attribute, value) {
        if (!(attribute in this.attributes)) return;
        
        if (value >= 3 && value <= 18) {
            this.attributes[attribute].score = value;
        } else {
            this.attributes[attribute].score = 0;
        }
        this.attributes[attribute].bonus = this.abilityBonuses[this.attributes[attribute].score];
        
        this.calculateInfo(false);
    }
    
    generateScores() {
        this.generateAttribute("Strength");
        this.generateAttribute("Dexterity");
        this.generateAttribute("Constitution");
        this.generateAttribute("Wisdom");
        this.generateAttribute("Intelligence");
        this.generateAttribute("Charisma");
    }
    
    generateAttribute(attr) {
        const oldValue = this.attributes[attr].score;
        let valid;
        do {
            this.setAttribute(attr, this.rollScore());
            if (this.classAllowed(this.class.name)) {
                valid = true;
            } else {
                valid = false;
                this.setAttribute(attr, oldValue);
            }
        } while (!valid);
    }
    
    rollScore() {
        return this.rollDie(6) + this.rollDie(6) + this.rollDie(6);
    }
    
    rollDie(sides) {
        if (sides === 0) return 0;
        let value = Math.floor((Math.random() * sides) + 1);
        return value;
    }
    
    rollStartingGold() {
        this.startingGold = (this.rollDie(6) + this.rollDie(6) + this.rollDie(6)) * 10;
        return this.startingGold;
    }

    getInitiativeBonus() {
        let result = this.attributes.Dexterity.bonus;
        if (this.race === "Halfling") result += 1;
        return result;
    }

    getUnarmoredAC() {
        return 11 + this.attributes.Dexterity.bonus;
    }

    getMeleeAttackBonus() {
        return this.baseAttackBonus + this.attributes.Strength.bonus;
    }
    
    getRangedAttackBonus() {
        let result = this.baseAttackBonus + this.attributes.Dexterity.bonus;
        if (this.race === "Halfling") result += 1;
        return result;
    }
    
    getDeathRaySave() {
        let result = this.savingThrows.deathRay;
        if(this.race === "Dwarf" || this.race === "Halfling") result -= 4;
        return result;
    }
    
    getMagicWandsSave() {
        let result = this.savingThrows.magicWands;
        if(this.race === "Dwarf" || this.race === "Halfling") result -= 4;
        if(this.race === "Elf") result -= 2;
        return result;
    }
    
    getParalysisSave() {
        let result = this.savingThrows.paralysis;
        
        if(this.race === "Dwarf" || this.race === "Halfling") result -= 4;
        if(this.race === "Elf") result -= 1;
        
        return result;
    }
    
    getDragonBreathSave() {
        let result = this.savingThrows.dragonBreath;
        if(this.race === "Dwarf" || this.race === "Halfling") result -= 3;
        return result;
    }
    
    getSpellsSave() {
        let result = this.savingThrows.spells;

        if(this.race === "Dwarf" || this.race === "Halfling") result -= 4;
        if(this.race === "Elf") result -= 2;

        return result;
    }
}
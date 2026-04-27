(function () {
    'use strict';

    const ABILITIES = ['Strength', 'Dexterity', 'Constitution', 'Intelligence', 'Wisdom', 'Charisma'];
    const TURN_UNDEAD_KEYS = ['skeleton', 'zombie', 'ghoul', 'wight', 'wraith', 'mummy', 'spectre', 'vampire', 'ghost'];
    const THIEF_SKILL_KEYS = ['openLocks', 'removeTraps', 'pickPockets', 'moveSilently', 'climbWalls', 'hide', 'listen'];
    const SPELLCASTERS = new Set(['Mage', 'Cleric', 'Druid', 'FighterMage', 'MageThief']);
    const COMBO_CLASSES = new Set(['FighterMage', 'MageThief']);
    const THIEF_CLASSES = new Set(['Thief', 'MageThief']);
    const CONTROL_ANIMAL_KEYS = ['hd0','hd1','hd2','hd3','hd4','hd5','hd6','hd7','hd8','hd9','hd10'];
    const STORAGE_KEY = 'bfcg.character.v1';

    const cg = new BasicFantasyCharGenerator();

    function $(sel) { return document.querySelector(sel); }
    function abilitySelect(attr) { return document.getElementById(`character_${attr.toLowerCase()}_select`); }

    function populateSelect(select, values, selectedValue) {
        const fragment = document.createDocumentFragment();
        for (const v of values) {
            const opt = document.createElement('option');
            opt.value = String(v);
            opt.textContent = String(v);
            if (String(v) === String(selectedValue)) opt.selected = true;
            fragment.appendChild(opt);
        }
        select.appendChild(fragment);
    }

    function buildSelects() {
        const levels = Array.from({ length: 20 }, (_, i) => i + 1);
        populateSelect($('#character_level_select'), levels, 1);

        const scores = Array.from({ length: 16 }, (_, i) => i + 3);
        for (const attr of ABILITIES) populateSelect(abilitySelect(attr), scores, 10);

        populateSelect($('#swap_a'), ABILITIES, ABILITIES[0]);
        populateSelect($('#swap_b'), ABILITIES, ABILITIES[1]);
    }

    function setText(id, value) {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
    }

    function formatBonus(n) {
        return n >= 0 ? `+${n}` : String(n);
    }

    function renderSpecialAbilities() {
        const container = $('#special_abilities');
        container.textContent = '';
        const ul = document.createElement('ul');
        for (const ability of cg.specialAbilities) {
            const li = document.createElement('li');
            li.textContent = ability;
            ul.appendChild(li);
        }
        container.appendChild(ul);
    }

    function reloadRaceSelect() {
        for (const opt of $('#character_race_select').options) {
            opt.disabled = cg.races[opt.value].allowedClasses.indexOf(cg.class.name) === -1;
        }
    }

    function reloadClassSelect() {
        for (const opt of $('#character_class_select').options) {
            const allowed = cg.classAllowed(opt.value);
            opt.disabled = (!allowed && !cg.switchPrimary) || (!allowed && COMBO_CLASSES.has(opt.value));
        }
    }

    function reloadAbilitySelects() {
        for (const attr of ABILITIES) {
            for (const opt of abilitySelect(attr).options) {
                opt.disabled = !cg.abilityAllowed(attr, opt.value);
            }
        }
    }

    function syncAttributeSelects() {
        for (const attr of ABILITIES) abilitySelect(attr).value = cg.attributes[attr].score;
    }

    function updateHeadline() {
        const name = cg.name.trim() || 'Untitled';
        const cls = cg.class.name;
        $('#character_headline').textContent = `${name} — ${cg.race} ${cls}, Level ${cg.level}`;
    }

    function updatePanelVisibility() {
        const cls = cg.class.name;
        const show = {
            spells: SPELLCASTERS.has(cls),
            turning: cls === 'Cleric',
            thief: THIEF_CLASSES.has(cls),
            control_animals: cls === 'Druid',
        };
        for (const [panel, visible] of Object.entries(show)) {
            const el = document.querySelector(`.panel[data-panel="${panel}"]`);
            if (el) el.hidden = !visible;
        }
    }

    function updateModifiers() {
        for (const attr of ABILITIES) {
            const id = `${attr.toLowerCase()}_mod`;
            setText(id, `(${formatBonus(cg.attributes[attr].bonus)})`);
        }
    }

    function updateSheet() {
        reloadClassSelect();
        reloadRaceSelect();
        reloadAbilitySelects();
        updateModifiers();
        updateHeadline();
        updatePanelVisibility();

        setText('base_attack_bonus', cg.baseAttackBonus);
        setText('melee_attack_bonus', cg.getMeleeAttackBonus());
        setText('ranged_attack_bonus', cg.getRangedAttackBonus());
        setText('ac_unarmored', cg.getUnarmoredAC());
        setText('ac_bonus', formatBonus(cg.attributes.Dexterity.bonus));
        setText('initiative', formatBonus(cg.getInitiativeBonus()));
        setText('hit_points', cg.getTotalHP());
        setText('starting_gold', cg.startingGold);
        const halflingNote = document.getElementById('halfling_ac_note');
        if (halflingNote) halflingNote.hidden = cg.race !== 'Halfling';
        setText('spells_per_level', cg.spells);
        setText('death', cg.getDeathRaySave());
        setText('wands', cg.getMagicWandsSave());
        setText('paralysis', cg.getParalysisSave());
        setText('breath', cg.getDragonBreathSave());
        setText('spells', cg.getSpellsSave());

        for (const k of TURN_UNDEAD_KEYS) setText(k, cg.turnUndead[k]);
        for (const k of THIEF_SKILL_KEYS) setText(k, cg.thiefSkills[k]);
        for (const k of CONTROL_ANIMAL_KEYS) setText(k, cg.controlAnimals[k]);

        renderSpecialAbilities();

        save();
    }

    function snapshot() {
        const attrs = {};
        for (const attr of ABILITIES) attrs[attr] = cg.attributes[attr].score;
        return {
            name: cg.name,
            race: cg.race,
            class: cg.class.name,
            level: cg.level,
            switchPrimary: cg.switchPrimary,
            attributes: attrs,
            hitPoints: cg.hitPoints,
            startingGold: cg.startingGold,
        };
    }

    function save() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot()));
        } catch (e) {
            // localStorage unavailable (private mode, etc.) — silently ignore.
        }
    }

    function load() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return null;
            return JSON.parse(raw);
        } catch (e) {
            return null;
        }
    }

    function applyState(state) {
        if (!state) return false;
        cg.name = typeof state.name === 'string' ? state.name : '';
        cg.setRace(state.race || 'Human');
        cg.setClass(state.class || 'Fighter');
        cg.setLevel(parseInt(state.level, 10) || 1);
        if (state.attributes) {
            for (const attr of ABILITIES) {
                const v = parseInt(state.attributes[attr], 10);
                if (Number.isFinite(v)) cg.setAttribute(attr, v);
            }
        }
        if (typeof state.hitPoints === 'number') cg.hitPoints = state.hitPoints;
        if (typeof state.startingGold === 'number') cg.startingGold = state.startingGold;
        cg.setSwitchPrimary(!!state.switchPrimary);
        return true;
    }

    function applyDefaults() {
        cg.name = '';
        cg.setRace('Human');
        cg.setClass('Fighter');
        cg.setLevel(1);
        for (const attr of ABILITIES) cg.setAttribute(attr, 10);
    }

    function syncControlsFromState() {
        $('#character_name').value = cg.name;
        $('#character_race_select').value = cg.race;
        $('#character_class_select').value = cg.class.name;
        $('#character_level_select').value = cg.level;
        $('#switch_primary').checked = cg.switchPrimary;
        syncAttributeSelects();
    }

    function init() {
        buildSelects();

        const state = load();
        if (!applyState(state)) applyDefaults();
        syncControlsFromState();
        updateSheet();

        $('#character_name').addEventListener('input', (e) => {
            cg.name = e.target.value;
            updateHeadline();
            save();
        });

        $('#roll_ability_scores').addEventListener('click', () => {
            cg.generateScores();
            if (cg.switchPrimary) cg.switchPrimaryAttribute();
            syncAttributeSelects();
            updateSheet();
        });

        $('#reroll_hp').addEventListener('click', () => {
            cg.rerollHitPoints();
            updateSheet();
        });

        $('#roll_starting_gold').addEventListener('click', () => {
            cg.rollStartingGold();
            updateSheet();
        });

        $('#swap_button').addEventListener('click', () => {
            cg.swapAttributes($('#swap_a').value, $('#swap_b').value);
            syncAttributeSelects();
            updateSheet();
        });

        $('#switch_primary').addEventListener('change', (e) => {
            cg.setSwitchPrimary(e.target.checked);
            syncAttributeSelects();
            updateSheet();
        });

        $('#character_class_select').addEventListener('change', (e) => {
            cg.setClass(e.target.value);
            if (cg.switchPrimary) cg.switchPrimaryAttribute();
            syncAttributeSelects();
            updateSheet();
        });

        $('#character_level_select').addEventListener('change', (e) => {
            cg.setLevel(parseInt(e.target.value, 10));
            updateSheet();
        });

        $('#character_race_select').addEventListener('change', (e) => {
            cg.setRace(e.target.value);
            updateSheet();
        });

        for (const attr of ABILITIES) {
            abilitySelect(attr).addEventListener('change', (e) => {
                cg.setAttribute(attr, parseInt(e.target.value, 10));
                updateSheet();
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();

(function () {
    'use strict';

    const ABILITIES = ['Strength', 'Dexterity', 'Constitution', 'Intelligence', 'Wisdom', 'Charisma'];
    const TURN_UNDEAD_KEYS = ['skeleton', 'zombie', 'ghoul', 'wight', 'wraith', 'mummy', 'spectre', 'vampire', 'ghost'];
    const THIEF_SKILL_KEYS = ['openLocks', 'removeTraps', 'pickPockets', 'moveSilently', 'climbWalls', 'hide', 'listen'];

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
    }

    function setText(id, value) {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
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
            opt.disabled = (!allowed && !cg.switchPrimary) || (!allowed && opt.value === 'FighterMage');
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

    function updateSheet() {
        reloadClassSelect();
        reloadRaceSelect();
        reloadAbilitySelects();

        setText('base_attack_bonus', cg.baseAttackBonus);
        setText('melee_attack_bonus', cg.getMeleeAttackBonus());
        setText('ranged_attack_bonus', cg.getRangedAttackBonus());
        setText('ac_bonus', cg.attributes.Dexterity.bonus);
        setText('hit_points', cg.getTotalHP());
        setText('spells_per_level', cg.spells);
        setText('death', cg.getDeathRaySave());
        setText('wands', cg.getMagicWandsSave());
        setText('paralysis', cg.getParalysisSave());
        setText('breath', cg.getDragonBreathSave());
        setText('spells', cg.getSpellsSave());

        for (const k of TURN_UNDEAD_KEYS) setText(k, cg.turnUndead[k]);
        for (const k of THIEF_SKILL_KEYS) setText(k, cg.thiefSkills[k]);

        renderSpecialAbilities();
    }

    function init() {
        buildSelects();

        cg.setRace('Human');
        cg.setClass('Fighter');
        cg.setLevel(1);
        for (const attr of ABILITIES) cg.setAttribute(attr, 10);

        updateSheet();

        $('#roll_ability_scores').addEventListener('click', () => {
            cg.generateScores();
            if (cg.switchPrimary) cg.switchPrimaryAttribute();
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

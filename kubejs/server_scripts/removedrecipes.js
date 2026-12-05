ServerEvents.recipes(event => {
    event.remove({ mod: 'farmersdelight' })
    event.remove({ mod: 'powah' })
    event.remove({ mod: 'gtceu' })
    event.remove({ mod: 'faktocraft' })
    event.remove({ mod: 'create' })
    event.remove({ mod: 'immersiveengineering' })
    event.remove({ mod: 'actuallyadditions' })
    event.remove({ mod: 'exdeorum' })
    event.remove({ mod: 'mekanism' })
    event.remove({ mod: 'enderio' })
    event.remove({ mod: 'ae2' })
    event.remove({ mod: 'ceramicbucket' })
    event.remove({ mod: 'createcasing' })
    event.remove({ mod: 'create_new_age' })
    event.remove({ mod: 'createaddition' })
    event.remove({ mod: 'create_deep_dark' })
    event.remove({ mod: 'create_enchantment_industry' })
    event.remove({ mod: 'create_sa' })
    event.remove({ mod: 'create_creative' })
    event.remove({ mod: 'create_central_kitchen' })
    event.remove({ mod: 'supplementaries'})
    event.remove({ mod: 'botania' })
    event.remove({ mod: 'thermal' })
    event.remove({ mod: 'mysticalagriculture' })
    event.remove({ mod: 'havencobblegens' })
    event.remove({ mod: 'storagedrawers' })
    event.remove({ mod: 'chimes'})
    event.remove({ mod: 'eidolon'})
    event.remove({ mod: 'alltheores'})
    event.remove({ mod: 'ad_astra'})
    event.remove({ mod: 'ars_nouveau'})
    event.remove({ mod: 'projecte'})
    event.remove({ mod: 'extendedcrafting'})
	event.remove({ mod: 'refurbished_furniture'})
	event.remove({ mod: 'refurbished_furniture', type: 'crafting_shaped' })
	event.remove({ mod: 'refurbished_furniture', type: 'crafting_shapeless' })
	event.remove({ mod: 'refurbished_furniture', type: 'refurbished_furniture:constructing' })
    

    //output removal
    event.remove({ output: 'minecraft:crafting_table' })
    event.remove({ output: 'minecraft:wooden_pickaxe' })
    event.remove({ output: 'minecraft:wooden_shovel' })
    event.remove({ output: 'minecraft:wooden_axe' })
    event.remove({ output: 'minecraft:wooden_sword' })
    event.remove({ output: 'minecraft:wooden_hoe' })
    event.remove({ output: 'minecraft:brick' })
    event.remove({ output: 'minecraft:map' })
    event.remove({ output: 'supplementaries:safe' })
	event.remove({ output: 'mekanism:basic_chemical_tank' })
	event.remove({ output: 	'minecraft:jukebox' })
    event.remove({ output: 'eidolon:pewter_ingot' })
    event.remove({ output: 'eidolon:pewter_blend' })
    event.remove({ output: 'eidolon:pewter_nugget' })
    event.remove({ output: 'eidolon:pewter_block' })
    event.remove({ output: 'eidolon:pewter_inlay' })
    event.remove({ output: 'eidolon:unholy_symbol' })
    event.remove({ output: 'eidolon:holy_symbol' })
    event.remove({ output: 'minecraft:flint' })

    event.remove({ input: 'eidolon:pewter_ingot' })
    event.remove({ input: 'eidolon:arcane_gold_ingot' })
})

    //tag based output removal
    ServerEvents.recipes(event => {
    event.remove({ output: '#botanypots:all_botany_pots' })
})

    //breakability adding
ServerEvents.tags('block', event => {
    //LV MACHINES

    event.remove('gtceu:mineable/pickaxe_or_wrench', 'gtceu:primitive_blast_furnace')
    event.remove('forge:mineable/wrench', 'gtceu:primitive_blast_furnace')
    event.add('minecraft:mineable/pickaxe', 'gtceu:primitive_blast_furnace')

    event.remove('gtceu:mineable/pickaxe_or_wrench', 'gtceu:lv_combustion')
    event.remove('forge:mineable/wrench', 'gtceu:lv_combustion')
    event.add('minecraft:mineable/pickaxe', 'gtceu:lv_combustion')

    event.remove('gtceu:mineable/pickaxe_or_wrench', 'gtceu:lv_arc_furnace')
    event.remove('forge:mineable/wrench', 'gtceu:lv_arc_furnace')
    event.add('minecraft:mineable/pickaxe', 'gtceu:lv_arc_furnace')

    event.remove('gtceu:mineable/pickaxe_or_wrench', 'gtceu:lv_assembler')
    event.remove('forge:mineable/wrench', 'gtceu:lv_assembler')
    event.add('minecraft:mineable/pickaxe', 'gtceu:lv_assembler')

    event.remove('gtceu:mineable/pickaxe_or_wrench', 'gtceu:lv_mixer')
    event.remove('forge:mineable/wrench', 'gtceu:lv_mixer')
    event.add('minecraft:mineable/pickaxe', 'gtceu:lv_mixer')

    //MV MACHINES

    event.remove('gtceu:mineable/pickaxe_or_wrench', 'gtceu:mv_combustion')
    event.remove('forge:mineable/wrench', 'gtceu:mv_combustion')
    event.add('minecraft:mineable/pickaxe', 'gtceu:mv_combustion')

    event.remove('gtceu:mineable/pickaxe_or_wrench', 'gtceu:mv_arc_furnace')
    event.remove('forge:mineable/wrench', 'gtceu:mv_arc_furnace')
    event.add('minecraft:mineable/pickaxe', 'gtceu:mv_arc_furnace')

    event.remove('gtceu:mineable/pickaxe_or_wrench', 'gtceu:mv_assembler')
    event.remove('forge:mineable/wrench', 'gtceu:mv_assembler')
    event.add('minecraft:mineable/pickaxe', 'gtceu:mv_assembler')

    event.remove('gtceu:mineable/pickaxe_or_wrench', 'gtceu:mv_mixer')
    event.remove('forge:mineable/wrench', 'gtceu:mv_mixer')
    event.add('minecraft:mineable/pickaxe', 'gtceu:mv_mixer')
})
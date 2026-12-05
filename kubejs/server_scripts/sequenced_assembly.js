ServerEvents.recipes(event => {
  event.recipes.create.sequenced_assembly([
        'ouro:copper_mechanism'
     ], 'create:copper_sheet', [
        event.recipes.createDeploying('ouro:incomplete_copper_mechanism', ['ouro:incomplete_copper_mechanism', 'create:electron_tube']),
        event.recipes.createDeploying('ouro:incomplete_copper_mechanism', ['ouro:incomplete_copper_mechanism', 'minecraft:quartz']),
        event.recipes.create.pressing('ouro:incomplete_copper_mechanism', 'ouro:incomplete_copper_mechanism')
     ]).transitionalItem('ouro:incomplete_copper_mechanism').loops(4)

      event.recipes.create.sequenced_assembly([
        'botania:mana_spreader'
     ], 'immersiveengineering:fiberboard', [
        event.recipes.createDeploying('immersiveengineering:fiberboard', ['immersiveengineering:fiberboard', 'botania:livingwood']),
        event.recipes.create.pressing('immersiveengineering:fiberboard', 'immersiveengineering:fiberboard')
     ]).transitionalItem('immersiveengineering:fiberboard').loops(2)

     event.recipes.create.sequenced_assembly([
        'ouro:liminal_inscriber_press'
     ], 'ouro:plastic', [
         event.recipes.create.pressing('ouro:plastic', 'ouro:incomplete_inscriber_press'),
        event.recipes.createDeploying('ouro:incomplete_inscriber_press', ['ouro:liminal_inscriber_press', 'thermal:cured_rubber'])
     ]).transitionalItem('ouro:incomplete_inscriber_press').loops(1)

     event.recipes.create.sequenced_assembly([
        'botania:mana_distributor'
     ], 'immersiveengineering:fiberboard', [
        event.recipes.createDeploying('immersiveengineering:fiberboard', ['immersiveengineering:fiberboard', 'botania:livingrock']),
        event.recipes.createDeploying('immersiveengineering:fiberboard', ['immersiveengineering:fiberboard', 'botania:rune_mana']),
        event.recipes.create.pressing('immersiveengineering:fiberboard', 'immersiveengineering:fiberboard')
     ]).transitionalItem('immersiveengineering:fiberboard').loops(2)

     event.recipes.create.sequenced_assembly([
        'immersiveengineering:component_electronic'
     ], 'immersiveengineering:slab_treated_wood_horizontal', [
        event.recipes.createDeploying('kubejs:incomplete_component_electronic', ['kubejs:incomplete_component_electronic', 'minecraft:redstone']),
        event.recipes.createDeploying('kubejs:incomplete_component_electronic', ['kubejs:incomplete_component_electronic', 'create:golden_sheet']),
        event.recipes.create.pressing('kubejs:incomplete_component_electronic', 'kubejs:incomplete_component_electronic'),
        event.recipes.createDeploying('kubejs:incomplete_component_electronic', ['kubejs:incomplete_component_electronic', 'minecraft:quartz'])
     ]).transitionalItem('kubejs:incomplete_component_electronic').loops(2)

     event.recipes.create.sequenced_assembly([
         'ae2:formation_core'
     ], 'ouro:plastic', [
         event.recipes.createDeploying('ouro:plastic', ['ouro:plastic', 'minecraft:glowstone_dust']),
         event.recipes.create.pressing('ouro:plastic', 'ouro:plastic')
     ]).transitionalItem('ouro:plastic').loops(1)

     event.recipes.create.sequenced_assembly([
         'ae2:annihilation_core'
     ], 'ouro:plastic', [
         event.recipes.createDeploying('ouro:plastic', ['ouro:plastic', 'minecraft:redstone']),
         event.recipes.create.pressing('ouro:plastic', 'ouro:plastic')
     ]).transitionalItem('ouro:plastic').loops(1)

     event.recipes.create.sequenced_assembly([
        'eidolon:soulfire_wand'
     ], 'minecraft:stick', [
        event.recipes.createDeploying('minecraft:stick', ['minecraft:stick', 'eidolon:arcane_gold_ingot']),
        event.recipes.createDeploying('minecraft:stick', ['minecraft:stick', 'botania:mana_string']),
        event.recipes.create.pressing('minecraft:stick', 'minecraft:stick'),
        event.recipes.createDeploying('minecraft:stick', ['minecraft:stick', 'eidolon:lesser_soul_gem'])
     ]).transitionalItem('minecraft:stick').loops(1)

     event.recipes.create.sequenced_assembly([
        'immersiveengineering:light_engineering'
     ], 'kubejs:light_engineering_empty', [
        event.recipes.createDeploying('kubejs:light_engineering_empty', ['kubejs:light_engineering_empty', 'immersiveengineering:component_electronic']),
        event.recipes.createDeploying('kubejs:light_engineering_empty', ['kubejs:light_engineering_empty', 'thermal:cured_rubber']),
        event.recipes.createDeploying('kubejs:light_engineering_empty', ['kubejs:light_engineering_empty', 'kubejs:fluorescent_tube']),
        event.recipes.create.pressing('kubejs:light_engineering_empty', 'kubejs:light_engineering_empty')
     ]).transitionalItem('kubejs:light_engineering_empty').loops(1)

     event.recipes.create.sequenced_assembly([
        'immersiveengineering:rs_engineering'
     ], 'kubejs:light_engineering_empty', [
        event.recipes.createDeploying('kubejs:light_engineering_empty', ['kubejs:light_engineering_empty', 'minecraft:redstone_block']),
        event.recipes.createDeploying('kubejs:light_engineering_empty', ['kubejs:light_engineering_empty', 'thermal:cured_rubber']),
        event.recipes.createDeploying('kubejs:light_engineering_empty', ['kubejs:light_engineering_empty', 'kubejs:fluorescent_tube']),
        event.recipes.create.pressing('kubejs:light_engineering_empty', 'kubejs:light_engineering_empty')
     ]).transitionalItem('kubejs:light_engineering_empty').loops(1)

     event.recipes.create.sequenced_assembly([
        'immersiveengineering:heavy_engineering'
     ], 'kubejs:heavy_engineering_empty', [
        event.recipes.createDeploying('kubejs:heavy_engineering_empty', ['kubejs:light_engineering_empty', 'kubejs:soul_fuse']),
        event.recipes.createDeploying('kubejs:heavy_engineering_empty', ['kubejs:light_engineering_empty', 'ouro:conductive_processor']),
        event.recipes.createDeploying('kubejs:heavy_engineering_empty', ['kubejs:light_engineering_empty', 'exdeorum:sculk_core']),
        event.recipes.create.pressing('kubejs:heavy_engineering_empty', 'kubejs:light_engineering_empty')
     ]).transitionalItem('kubejs:heavy_engineering_empty').loops(1)

     event.recipes.create.sequenced_assembly([
         'endrem:nether_eye'
     ], 'thermal:rich_slag', [
         event.recipes.create.filling('endrem:nether_eye', ['endrem:nether_eye', Fluid.of('brewinandchewin:beer', 1000)])
     ]).transitionalItem('endrem:nether_eye').loops(100)

     event.recipes.create.sequenced_assembly([
         'kubejs:crowbar'
     ], 'immersiveengineering:stick_steel', [
         event.recipes.createDeploying('immersiveengineering:stick_steel', ['immersiveengineering:stick_steel', 'thermal:lead_ingot']),
         event.recipes.createDeploying('immersiveengineering:stick_steel', ['immersiveengineering:stick_steel', 'minecraft:redstone']),
         event.recipes.create.pressing('immersiveengineering:stick_steel', 'immersiveengineering:stick_steel')
     ]).transitionalItem('immersiveengineering:stick_steel').loops(1)
})
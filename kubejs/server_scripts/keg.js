ServerEvents.recipes(event => {
    event.remove({ type: 'brewinandchewin:fermenting' })
    event.remove({output: 'brewinandchewin:ice_crate'})
    event.remove({output: 'brewinandchewin:heating_cask'})
})

ServerEvents.recipes(event => {

    event.replaceInput(
        { output: 'brewinandchewin:keg' },
        'minecraft:honeycomb',
        'botania:rune_gluttony'
    )

    event.replaceInput(
        { output: 'brewinandchewin:keg' },
        '#minecraft:planks',
        'immersiveengineering:treated_wood_horizontal'
    )

    event.replaceInput(
        { output: 'brewinandchewin:keg' },
        'minecraft:iron_ingot',
        'thermal:lead_ingot'
    )

    event.custom({
        "type": "brewinandchewin:fermenting",
        "basefluid": {
            "count": 1000,
            "fluid": "minecraft:water"
        },
        "experience": 1.0,
        "fermentingtime": 9600,
        "ingredients": [
                {
                    "item": "kubejs:cut_carpet"
                },
                {
                    "item": "kubejs:cut_carpet"
                },
                {
                    "item": "minecraft:sugar"
                }
        ],
        "recipe_book_tab": "meals",
        "result": {
        "count": 8,
        "item": "minecraft:dirt"
        },
        "temperature": 4
    })

    event.custom({
        "type": "brewinandchewin:fermenting",
        "basefluid": {
            "count": 1000,
            "fluid": "immersiveengineering:redstone_acid"
        },
        "experience": 1.0,
        "fermentingtime": 1200,
        "ingredients": [
                {
                    "item": "kubejs:wallpaper"
                },
                {
                    "item": "kubejs:wallpaper"
                },
                {
                    "item": "kubejs:wallpaper"
                }
        ],
        "recipe_book_tab": "meals",
        "result": {
        "count": 4,
        "item": "thermal:lead_dust"
        },
        "temperature": 3
    })
})

ServerEvents.recipes(event => {
  event.custom({
    type: 'brewinandchewin:fermenting',
    basefluid: {
      count: 1000,
      fluid: 'minecraft:water'
    },

    ingredients: [
      { item: 'minecraft:wheat' },
      { item: 'minecraft:sugar' },
      { tag: 'forge:crops/potato' }
    ],
    result: {
      count: 1000,
      fluid: 'brewinandchewin:beer'
    },
    // Temperature: 1 = Cold, 2 = Chilly, 3 = Normal, 4 = Warm, 5 = Hot
    temperature: 3,
    fermentingtime: 600,
    experience: 1.0
  })
})

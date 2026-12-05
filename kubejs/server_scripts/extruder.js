ServerEvents.recipes(event => {

	let rock_gen = (output, adjacent, below) => {
    event.custom({
        "type": "thermal:rock_gen",
        "adjacent": adjacent,
        "below": below,
        "result": {
            "item": output
        }
      })
    }

    rock_gen('create_creative:soul', 
        'supplementaries:cage', 
        'minecraft:spawner'
    )

    rock_gen('kubejs:fluorescent_tube', 
        'thermal:device_collector', 
        'actuallyadditions:lamp_yellow'
    )

    rock_gen('thermal:rubber', 
        'kubejs:wallpaper1'
    )

    rock_gen('minecraft:netherrack', 
        'thermal:device_collector',
        'kubejs:red_carpet'
    )

    rock_gen('miners_delight:silverfish_eggs', 
        'supplementaries:cage',
        'kubejs:carpet'
    )
})
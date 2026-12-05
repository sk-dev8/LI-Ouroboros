PlayerEvents.tick(event => {
    const { player } = event
    if (player.age % 20 !== 0 || player.isCreative() || player.isSpectator()) return
    const isHolding = player.mainHandItem.id === 'kubejs:hot_steel' || player.offHandItem.id === 'kubejs:hot_steel'
    if (!isHolding) return
    let totalCount = player.inventory.count('kubejs:hot_steel')
    let damageAmount = Math.min(totalCount * 1.0, 20.0)
    if (damageAmount > 0) {
        player.attack(player.damageSources().hotFloor(), damageAmount)
    }
})
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('mekanism:creative_fluid_tank', {
      mekData: {
        FluidTanks: [
          {
            Tank: 0b,
            stored: {
              Amount: 2147483647,
              FluidName: 'minecraft:water'
            }
          }
        ]
      }
    }).strongNBT(),
    [
      'AAA',
      'BBA',
      'BBC'
    ],
    {
      A: 'mekanism:ultimate_fluid_tank',
      B: 'minecraft:water_bucket',
      C: 'kubejs:mristr'
    }
  )
})

// sborka:recipe-new
ServerEvents.recipes(event => {
  event.shapeless('kubejs:mristr', ['mekanism:dust_uranium', 'mekanism:alloy_atomic', 'mekanism:dust_uranium', 'mekanism:dust_uranium', 'mekanism:block_uranium', 'mekanism:dust_uranium', 'mekanism:dust_uranium', 'minecraft:diamond_block', 'mekanism:dust_uranium'])
})

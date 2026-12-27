ServerEvents.loaded(() => {
    // Определите этап с именем "mypack:iron_age", заблокируйте все рецепты из мода Create
    ChaptersEvents.defineStage('mristr:mristritem', [
        'kubejs:mristr'
    ])
})
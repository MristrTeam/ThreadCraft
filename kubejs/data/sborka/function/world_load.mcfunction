# Создано Sborka: запуск правил мира при загрузке мира.
scoreboard objectives add sborka_rules dummy
execute unless score #applied sborka_rules matches 1.. run function sborka:world_rules

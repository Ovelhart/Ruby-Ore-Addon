import { world, system, EquipmentSlot } from "@minecraft/server";

world.afterEvents.playerSpawn.subscribe(({ player, initialSpawn }) => {
    if (initialSpawn) {
        player.sendMessage("ruby ore loaded");
    }
});

const HELMET_ID = "rubyore:ruby_helmet";
const CHECK_INTERVAL_TICKS = 10; //0,5 segundo

system.runInterval(() => {
    for (const player of world.getAllPlayers()) {
        const equippable = player.getComponent("minecraft:equippable");
        if (!equippable) continue;

        const headItem = equippable.getEquipment(EquipmentSlot.Head);
        if (headItem?.typeId !== HELMET_ID) continue;

        player.addEffect("night_vision", 260, {
            amplifier: 0,
            showParticles: false,
        });
    }
}, CHECK_INTERVAL_TICKS);

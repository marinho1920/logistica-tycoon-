const DESTINATIONS = [
      { id: "serra_polo", name: "Polo Industrial - Serra", distanceKm: 28 },
        { id: "vitoria_porto", name: "Terminal Portuário - Vitória", distanceKm: 42 },
          { id: "guarapari_centro", name: "Centro Comercial - Guarapari", distanceKm: 55 },
            { id: "sul_es", name: "Distrito Logístico - Sul", distanceKm: 130 }
            ];

            const TRUCKS = [
              { id: "fiorino", name: "Fiorino Express", maxKg: 650, minLevel: 1, travelSec: 8 },
                { id: "vuc", name: "Caminhão VUC", maxKg: 3000, minLevel: 2, travelSec: 12 },
                  { id: "truck", name: "Truck Baú", maxKg: 14000, minLevel: 4, travelSec: 18 },
                    { id: "carreta", name: "Carreta Carga Pesada", maxKg: 32000, minLevel: 7, travelSec: 26 }
                    ];

                    const CARGO_TEMPLATES = [
                      { title: "Pacotes Marketplace", company: "Envio Rápido BR", minLevel: 1, minKg: 120, maxKg: 500, payout: 420, xp: 35 },
                        { title: "Caixas Eletrônicos", company: "TecSul", minLevel: 2, minKg: 900, maxKg: 2600, payout: 1150, xp: 80 },
                          { title: "Paletes Alimentos", company: "Rede Sabor", minLevel: 4, minKg: 4500, maxKg: 12500, payout: 2900, xp: 170 },
                            { title: "Bobinas de Aço", company: "MetalNorte", minLevel: 7, minKg: 16000, maxKg: 30000, payout: 6800, xp: 340 }
                            ];
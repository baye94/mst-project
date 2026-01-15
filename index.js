import kruskalMST from "./algorithms/Kruskal";
import edges from "./data/edges";

const verticesCount = 5;

const result = kruskalMST(verticesCount, edges);

console.log("===== Connexions sélectionnées (MST) =====");
result.mst.forEach(edge =>
  console.log(`Computer ${edge.from} ↔ Computer ${edge.to} (Cost: ${edge.weight})`)
);

console.log("Coût total du réseau:", result.totalCost);

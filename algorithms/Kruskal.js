const UnionFind = require("./UnionFind");

function kruskalMST(verticesCount, edges) {
  edges.sort((a, b) => a.weight - b.weight);

  const uf = new UnionFind(verticesCount);
  const mst = [];
  let totalCost = 0;

  for (const edge of edges) {
    if (uf.union(edge.from, edge.to)) {
      mst.push(edge);
      totalCost += edge.weight;
    }
  }

  return { mst, totalCost };
}

module.exports = kruskalMST;

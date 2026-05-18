"use client";

import { useCallback, useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { ChainNode } from "./chain-node";
import { ChainEdge } from "./chain-edge";
import { TIER_COLORS } from "@/lib/constants/theme";
import type { IndustryChain, ChainSegment } from "@/lib/types";

const nodeTypes = { chainNode: ChainNode };
const edgeTypes = { chainEdge: ChainEdge };

interface ChainGraphProps {
  chain: IndustryChain;
  selectedSegmentId?: string;
  onNodeClick?: (segment: ChainSegment) => void;
}

export function ChainGraph({
  chain,
  selectedSegmentId,
  onNodeClick,
}: ChainGraphProps) {
  const initialNodes: Node[] = useMemo(
    () =>
      chain.segments.map((seg) => ({
        id: seg.id,
        type: "chainNode",
        position: seg.position,
        data: { ...seg, label: seg.name, selected: seg.id === selectedSegmentId },
      })),
    [chain.segments, selectedSegmentId]
  );

  const initialEdges: Edge[] = useMemo(
    () =>
      chain.edges.map((e) => ({
        id: e.id,
        source: e.source,
        target: e.target,
        type: "chainEdge",
        data: { label: e.label },
      })),
    [chain.edges]
  );

  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);

  const handleNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      const segment = chain.segments.find((s) => s.id === node.id);
      if (segment && onNodeClick) {
        onNodeClick(segment);
      }
    },
    [chain.segments, onNodeClick]
  );

  return (
    <div className="h-[420px] rounded-lg border border-border bg-card overflow-hidden">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={handleNodeClick}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        fitViewOptions={{ padding: 0.3 }}
        minZoom={0.3}
        maxZoom={2}
        proOptions={{ hideAttribution: true }}
      >
        <Background color="rgba(45, 51, 72, 0.1)" gap={24} size={1} />
        <Controls
          className="!rounded-lg !border-border !bg-card !shadow-none [&>button]:!bg-secondary [&>button]:!border-border [&>button]:!text-muted-foreground [&>button:hover]:!bg-accent"
          showInteractive={false}
        />
        <MiniMap
          className="!rounded-lg !border-border !bg-card/80"
          nodeColor={(node) => {
            const tier = (node.data as unknown as ChainSegment)?.tier;
            return tier ? TIER_COLORS[tier].hex : "#94a3b8";
          }}
          maskColor="rgba(15, 17, 21, 0.7)"
        />
      </ReactFlow>
    </div>
  );
}

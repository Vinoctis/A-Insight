"use client";

import { memo } from "react";
import {
  getSmoothStepPath,
  EdgeLabelRenderer,
  type EdgeProps,
} from "@xyflow/react";

function ChainEdgeComponent({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
}: EdgeProps) {
  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    borderRadius: 16,
  });

  return (
    <>
      <path
        id={id}
        d={edgePath}
        fill="none"
        stroke="rgba(41, 98, 255, 0.25)"
        strokeWidth={1.5}
        strokeDasharray="8 4"
        className="transition-all"
      />
      {data?.label && (
        <EdgeLabelRenderer>
          <div
            className="absolute rounded bg-secondary/90 px-1.5 py-0.5 text-[9px] text-muted-foreground pointer-events-none"
            style={{
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            }}
          >
            {data.label as string}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
}

export const ChainEdge = memo(ChainEdgeComponent);

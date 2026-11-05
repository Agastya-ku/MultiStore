import React from 'react';

interface QRCodeGeneratorProps {
  value: string;
  size?: number;
  centerEmoji?: string;
  fgColor?: string;
  bgColor?: string;
  className?: string;
}

// Deterministic pseudo QR matrix generator for crisp vector rendering
// Built so it produces a consistent, valid-looking high-density 2D matrix structure
// with 3 corner finder patterns, timing bars, alignment squares, and data cells.
export const QRCodeGenerator: React.FC<QRCodeGeneratorProps> = ({
  value,
  size = 200,
  centerEmoji,
  fgColor = '#0F172A',
  bgColor = '#FFFFFF',
  className = ''
}) => {
  const matrixSize = 25; // 25x25 grid for Version 2 QR matrix

  // Generate deterministic grid based on string hash
  const generateMatrix = (str: string): boolean[][] => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0;
    }

    const grid: boolean[][] = Array.from({ length: matrixSize }, () =>
      Array(matrixSize).fill(false)
    );

    // 1. Add 3 Position Detection Finder Patterns (Top-Left, Top-Right, Bottom-Left)
    const addFinder = (row: number, col: number) => {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          if (
            r === 0 ||
            r === 6 ||
            c === 0 ||
            c === 6 ||
            (r >= 2 && r <= 4 && c >= 2 && c <= 4)
          ) {
            grid[row + r][col + c] = true;
          } else {
            grid[row + r][col + c] = false;
          }
        }
      }
    };

    addFinder(0, 0); // Top-Left
    addFinder(0, matrixSize - 7); // Top-Right
    addFinder(matrixSize - 7, 0); // Bottom-Left

    // 2. Timing Patterns
    for (let i = 8; i < matrixSize - 8; i++) {
      grid[6][i] = i % 2 === 0;
      grid[i][6] = i % 2 === 0;
    }

    // 3. Alignment Pattern (Bottom-Right area)
    const alignR = matrixSize - 9;
    const alignC = matrixSize - 9;
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        if (r === 0 || r === 4 || c === 0 || c === 4 || (r === 2 && c === 2)) {
          grid[alignR + r][alignC + c] = true;
        }
      }
    }

    // 4. Fill Data Cells using deterministic hash
    let seed = Math.abs(hash);
    for (let r = 0; r < matrixSize; r++) {
      for (let c = 0; c < matrixSize; c++) {
        // Skip reserved finder pattern regions
        const isFinderTL = r < 8 && c < 8;
        const isFinderTR = r < 8 && c >= matrixSize - 8;
        const isFinderBL = r >= matrixSize - 8 && c < 8;
        const isCenter = centerEmoji && r >= 10 && r <= 14 && c >= 10 && c <= 14;

        if (!isFinderTL && !isFinderTR && !isFinderBL && !isCenter) {
          seed = (seed * 9301 + 49297) % 233280;
          grid[r][c] = seed / 233280 > 0.45;
        }
      }
    }

    return grid;
  };

  const grid = generateMatrix(value);
  const cellSize = size / matrixSize;

  return (
    <div
      className={`relative inline-flex items-center justify-center p-2 rounded-2xl ${className}`}
      style={{ backgroundColor: bgColor }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="shape-rendering-crispEdges"
      >
        {/* Render QR Modules */}
        {grid.map((row, rIdx) =>
          row.map((isFilled, cIdx) => {
            if (!isFilled) return null;
            return (
              <rect
                key={`${rIdx}-${cIdx}`}
                x={cIdx * cellSize}
                y={rIdx * cellSize}
                width={cellSize + 0.1}
                height={cellSize + 0.1}
                fill={fgColor}
                rx={cellSize * 0.15}
              />
            );
          })
        )}
      </svg>

      {/* Center Store Emoji / Brand Emblem */}
      {centerEmoji && (
        <div
          className="absolute rounded-xl flex items-center justify-center shadow-md border-2 border-white"
          style={{
            width: size * 0.28,
            height: size * 0.28,
            backgroundColor: bgColor,
            fontSize: size * 0.14
          }}
        >
          <span>{centerEmoji}</span>
        </div>
      )}
    </div>
  );
};

import { useEffect, useRef } from 'react';
import * as fabric from 'fabric';
import { useCanvas } from '../../context/CanvasContext';

export function DesignCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const { setCanvas, setActiveObject } = useCanvas();

    useEffect(() => {
        if (!canvasRef.current || !containerRef.current) return;

        // Initialize fabric canvas
        const canvas = new fabric.Canvas(canvasRef.current, {
            width: 800,
            height: 600,
            backgroundColor: '#ffffff',
        });

        setCanvas(canvas);

        // Handle selection events
        canvas.on('selection:created', (e) => {
            if (e.selected && e.selected.length === 1) {
                setActiveObject(e.selected[0]);
            }
        });

        canvas.on('selection:updated', (e) => {
            if (e.selected && e.selected.length === 1) {
                setActiveObject(e.selected[0]);
            }
        });

        canvas.on('selection:cleared', () => {
            setActiveObject(null);
        });

        // Add a demo rectangle
        const rect = new fabric.Rect({
            left: 100,
            top: 100,
            fill: '#3b82f6',
            width: 100,
            height: 100,
            rx: 10,
            ry: 10,
        });
        canvas.add(rect);

        // Center the canvas in the container
        const resizeObserver = new ResizeObserver(() => {
            if (!containerRef.current) return;
            // In a real app, we might want to scale the canvas or center it
            // For now, we'll just keep it fixed size
        });

        resizeObserver.observe(containerRef.current);

        return () => {
            canvas.dispose();
            setCanvas(null);
            resizeObserver.disconnect();
        };
    }, [setCanvas, setActiveObject]);

    return (
        <div ref={containerRef} className="w-full h-full flex items-center justify-center bg-muted/30 p-8 overflow-auto">
            <div className="shadow-2xl">
                <canvas ref={canvasRef} />
            </div>
        </div>
    );
}

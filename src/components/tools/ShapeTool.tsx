import { Square, Circle, Triangle } from 'lucide-react';
import { useCanvas } from '../../context/CanvasContext';
import * as fabric from 'fabric';

export function ShapeTool() {
    const { canvas } = useCanvas();

    const addRectangle = () => {
        if (!canvas) return;

        const rect = new fabric.Rect({
            left: 200,
            top: 200,
            fill: '#3b82f6',
            width: 150,
            height: 100,
            rx: 10,
            ry: 10,
        });

        canvas.add(rect);
        canvas.setActiveObject(rect);
        canvas.renderAll();
    };

    const addCircle = () => {
        if (!canvas) return;

        const circle = new fabric.Circle({
            left: 250,
            top: 150,
            radius: 60,
            fill: '#10b981',
        });

        canvas.add(circle);
        canvas.setActiveObject(circle);
        canvas.renderAll();
    };

    const addTriangle = () => {
        if (!canvas) return;

        const triangle = new fabric.Triangle({
            left: 300,
            top: 200,
            width: 120,
            height: 120,
            fill: '#f59e0b',
        });

        canvas.add(triangle);
        canvas.setActiveObject(triangle);
        canvas.renderAll();
    };

    return (
        <div className="w-80 bg-card border-l border-border p-4 overflow-y-auto">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Square className="w-5 h-5 text-primary" />
                Shapes
            </h2>

            <div className="space-y-4">
                <div className="grid grid-cols-3 gap-3">
                    <button
                        onClick={addRectangle}
                        className="flex flex-col items-center gap-2 p-4 border border-border rounded-lg hover:bg-accent transition-colors"
                    >
                        <Square className="w-8 h-8" />
                        <span className="text-xs">Rectangle</span>
                    </button>

                    <button
                        onClick={addCircle}
                        className="flex flex-col items-center gap-2 p-4 border border-border rounded-lg hover:bg-accent transition-colors"
                    >
                        <Circle className="w-8 h-8" />
                        <span className="text-xs">Circle</span>
                    </button>

                    <button
                        onClick={addTriangle}
                        className="flex flex-col items-center gap-2 p-4 border border-border rounded-lg hover:bg-accent transition-colors"
                    >
                        <Triangle className="w-8 h-8" />
                        <span className="text-xs">Triangle</span>
                    </button>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Fill Color</label>
                    <input
                        type="color"
                        defaultValue="#3b82f6"
                        className="w-full h-10 rounded-lg border border-border cursor-pointer"
                    />
                </div>
            </div>
        </div>
    );
}

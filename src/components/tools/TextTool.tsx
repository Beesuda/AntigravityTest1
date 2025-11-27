import { Type, Bold, Italic, AlignLeft } from 'lucide-react';
import { useCanvas } from '../../context/CanvasContext';
import * as fabric from 'fabric';

export function TextTool() {
    const { canvas } = useCanvas();

    const addText = () => {
        if (!canvas) return;

        const text = new fabric.Text('Double click to edit', {
            left: 150,
            top: 150,
            fontSize: 32,
            fontFamily: 'Inter, sans-serif',
            fill: '#000000',
        });

        canvas.add(text);
        canvas.setActiveObject(text);
        canvas.renderAll();
    };

    return (
        <div className="w-80 bg-card border-l border-border p-4 overflow-y-auto">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Type className="w-5 h-5 text-primary" />
                Text
            </h2>

            <div className="space-y-4">
                <button
                    onClick={addText}
                    className="w-full px-4 py-3 text-sm font-medium bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                >
                    Add Text
                </button>

                <div className="space-y-3">
                    <h3 className="text-sm font-medium text-muted-foreground">Quick Styles</h3>
                    <div className="grid grid-cols-3 gap-2">
                        <button className="px-3 py-2 text-xs border border-border rounded-lg hover:bg-accent transition-colors">
                            <Bold className="w-4 h-4 mx-auto" />
                        </button>
                        <button className="px-3 py-2 text-xs border border-border rounded-lg hover:bg-accent transition-colors">
                            <Italic className="w-4 h-4 mx-auto" />
                        </button>
                        <button className="px-3 py-2 text-xs border border-border rounded-lg hover:bg-accent transition-colors">
                            <AlignLeft className="w-4 h-4 mx-auto" />
                        </button>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Font Size</label>
                    <input
                        type="range"
                        min="12"
                        max="120"
                        defaultValue="32"
                        className="w-full"
                    />
                </div>
            </div>
        </div>
    );
}

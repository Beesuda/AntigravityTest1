import { Upload, Image as ImageIcon } from 'lucide-react';
import { useCanvas } from '../../context/CanvasContext';
import * as fabric from 'fabric';
import { useRef } from 'react';

export function ImageTool() {
    const { canvas } = useCanvas();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!canvas || !e.target.files || !e.target.files[0]) return;

        const file = e.target.files[0];
        const reader = new FileReader();

        reader.onload = async (event) => {
            const imgUrl = event.target?.result as string;

            const img = await fabric.Image.fromURL(imgUrl);
            img.scale(0.5);
            img.set({
                left: 100,
                top: 100,
            });
            canvas.add(img);
            canvas.setActiveObject(img);
            canvas.renderAll();
        };

        reader.readAsDataURL(file);
    };

    const addPlaceholderImage = () => {
        if (!canvas) return;

        // Create a placeholder rectangle with text
        const rect = new fabric.Rect({
            left: 150,
            top: 150,
            fill: '#e5e7eb',
            width: 200,
            height: 200,
            stroke: '#9ca3af',
            strokeWidth: 2,
            strokeDashArray: [5, 5],
        });

        const text = new fabric.Text('Image Placeholder', {
            left: 170,
            top: 235,
            fontSize: 14,
            fill: '#6b7280',
        });

        const group = new fabric.Group([rect, text], {
            left: 150,
            top: 150,
        });

        canvas.add(group);
        canvas.setActiveObject(group);
        canvas.renderAll();
    };

    return (
        <div className="w-80 bg-card border-l border-border p-4 overflow-y-auto">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-primary" />
                Images
            </h2>

            <div className="space-y-4">
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                />

                <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full px-4 py-3 text-sm font-medium bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                >
                    <Upload className="w-4 h-4" />
                    Upload Image
                </button>

                <button
                    onClick={addPlaceholderImage}
                    className="w-full px-4 py-3 text-sm font-medium bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors"
                >
                    Add Placeholder
                </button>

                <div className="pt-4 border-t border-border">
                    <p className="text-xs text-muted-foreground mb-3">Supported formats:</p>
                    <div className="flex flex-wrap gap-2">
                        {['JPG', 'PNG', 'SVG', 'WEBP'].map((format) => (
                            <span key={format} className="px-2 py-1 text-xs bg-muted rounded">
                                {format}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

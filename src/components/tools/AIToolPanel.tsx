import { Sparkles, Wand2 } from 'lucide-react';
import { useCanvas } from '../../context/CanvasContext';
import { useState } from 'react';
import * as fabric from 'fabric';

export function AIToolPanel() {
    const { canvas } = useCanvas();
    const [prompt, setPrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);

    const handleTextToImage = async () => {
        if (!canvas || !prompt.trim()) return;

        setIsGenerating(true);

        // Simulate AI generation delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Create a placeholder image (in real app, this would be AI-generated)
        const rect = new fabric.Rect({
            left: 50,
            top: 50,
            fill: `hsl(${Math.random() * 360}, 70%, 60%)`,
            width: 200,
            height: 200,
            rx: 10,
            ry: 10,
        });

        const text = new fabric.Text(prompt.substring(0, 20), {
            left: 60,
            top: 130,
            fontSize: 16,
            fill: '#ffffff',
            fontWeight: 'bold',
        });

        const group = new fabric.Group([rect, text], {
            left: 100,
            top: 100,
        });

        canvas.add(group);
        canvas.setActiveObject(group);
        canvas.renderAll();

        setIsGenerating(false);
        setPrompt('');
    };

    const handleVectorize = () => {
        if (!canvas) return;

        // Simulate vectorization by creating a simple vector shape
        const circle = new fabric.Circle({
            left: 300,
            top: 100,
            radius: 50,
            fill: '#10b981',
            stroke: '#059669',
            strokeWidth: 3,
        });

        canvas.add(circle);
        canvas.setActiveObject(circle);
        canvas.renderAll();
    };

    return (
        <div className="w-80 bg-card border-l border-border p-4 overflow-y-auto">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                AI Tools
            </h2>

            <div className="space-y-6">
                {/* Text to Image */}
                <div className="space-y-3">
                    <h3 className="text-sm font-medium text-muted-foreground">Text to Image</h3>
                    <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Describe what you want to create..."
                        className="w-full h-24 px-3 py-2 text-sm border border-input rounded-lg bg-background resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    <button
                        onClick={handleTextToImage}
                        disabled={!prompt.trim() || isGenerating}
                        className="w-full px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        {isGenerating ? 'Generating...' : 'Generate'}
                    </button>
                </div>

                {/* Vectorizer */}
                <div className="space-y-3">
                    <h3 className="text-sm font-medium text-muted-foreground">Vectorizer</h3>
                    <p className="text-xs text-muted-foreground">
                        Convert images to editable vector graphics
                    </p>
                    <button
                        onClick={handleVectorize}
                        className="w-full px-4 py-2 text-sm font-medium bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors flex items-center justify-center gap-2"
                    >
                        <Wand2 className="w-4 h-4" />
                        Create Vector Shape
                    </button>
                </div>
            </div>
        </div>
    );
}

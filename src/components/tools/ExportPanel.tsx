import { Download } from 'lucide-react';
import { useCanvas } from '../../context/CanvasContext';

export function ExportPanel() {
    const { canvas } = useCanvas();

    const exportAsPNG = () => {
        if (!canvas) return;

        const dataURL = canvas.toDataURL({
            format: 'png',
            quality: 1,
            multiplier: 1,
        });

        const link = document.createElement('a');
        link.download = 'design.png';
        link.href = dataURL;
        link.click();
    };

    const exportAsJPG = () => {
        if (!canvas) return;

        const dataURL = canvas.toDataURL({
            format: 'jpeg',
            quality: 0.9,
            multiplier: 1,
        });

        const link = document.createElement('a');
        link.download = 'design.jpg';
        link.href = dataURL;
        link.click();
    };

    const exportAsSVG = () => {
        if (!canvas) return;

        const svg = canvas.toSVG();
        const blob = new Blob([svg], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.download = 'design.svg';
        link.href = url;
        link.click();

        URL.revokeObjectURL(url);
    };

    return (
        <div className="absolute top-16 right-4 bg-card border border-border rounded-lg shadow-lg p-2 min-w-[200px] z-50">
            <div className="space-y-1">
                <button
                    onClick={exportAsPNG}
                    className="w-full px-4 py-2 text-sm text-left hover:bg-accent rounded-md transition-colors flex items-center gap-2"
                >
                    <Download className="w-4 h-4" />
                    Export as PNG
                </button>
                <button
                    onClick={exportAsJPG}
                    className="w-full px-4 py-2 text-sm text-left hover:bg-accent rounded-md transition-colors flex items-center gap-2"
                >
                    <Download className="w-4 h-4" />
                    Export as JPG
                </button>
                <button
                    onClick={exportAsSVG}
                    className="w-full px-4 py-2 text-sm text-left hover:bg-accent rounded-md transition-colors flex items-center gap-2"
                >
                    <Download className="w-4 h-4" />
                    Export as SVG
                </button>
            </div>
        </div>
    );
}

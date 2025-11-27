import { Download, Share2, Undo2, Redo2, ZoomIn, ZoomOut } from 'lucide-react';
import { useState } from 'react';
import { ExportPanel } from '../tools/ExportPanel';

export function Topbar() {
    const [showExport, setShowExport] = useState(false);

    return (
        <header className="h-14 bg-card border-b border-border flex items-center justify-between px-4 relative">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-accent rounded-lg transition-colors">
                        <Undo2 className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-accent rounded-lg transition-colors">
                        <Redo2 className="w-4 h-4" />
                    </button>
                </div>
                <div className="h-6 w-px bg-border" />
                <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-muted-foreground">Untitled Design</span>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-accent/50 rounded-lg p-1">
                    <button className="p-1.5 hover:bg-background rounded-md transition-colors">
                        <ZoomOut className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-medium w-12 text-center">100%</span>
                    <button className="p-1.5 hover:bg-background rounded-md transition-colors">
                        <ZoomIn className="w-3.5 h-3.5" />
                    </button>
                </div>

                <div className="h-6 w-px bg-border" />

                <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium hover:bg-accent rounded-lg transition-colors">
                    <Share2 className="w-4 h-4" />
                    Share
                </button>
                <button
                    onClick={() => setShowExport(!showExport)}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg transition-colors"
                >
                    <Download className="w-4 h-4" />
                    Export
                </button>
            </div>

            {showExport && <ExportPanel />}
        </header>
    );
}

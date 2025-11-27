import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { AIToolPanel } from '../tools/AIToolPanel';
import { TextTool } from '../tools/TextTool';
import { ShapeTool } from '../tools/ShapeTool';
import { ImageTool } from '../tools/ImageTool';

interface LayoutProps {
    children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
    const [activeTool, setActiveTool] = useState('select');

    const renderToolPanel = () => {
        switch (activeTool) {
            case 'templates':
                return <AIToolPanel />;
            case 'text':
                return <TextTool />;
            case 'shapes':
                return <ShapeTool />;
            case 'photos':
                return <ImageTool />;
            default:
                return null;
        }
    };

    return (
        <div className="flex h-screen w-screen bg-background overflow-hidden">
            <Sidebar activeTool={activeTool} onToolSelect={setActiveTool} />
            <div className="flex-1 flex flex-col h-full">
                <Topbar />
                <div className="flex-1 flex overflow-hidden">
                    <main className="flex-1 relative overflow-hidden bg-muted/30">
                        {children}
                    </main>
                    {renderToolPanel()}
                </div>
            </div>
        </div>
    );
}

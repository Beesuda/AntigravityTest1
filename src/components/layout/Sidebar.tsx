
import { LayoutTemplate, Type, Image, Shapes, Settings, MousePointer2 } from 'lucide-react';
import { cn } from '../../lib/utils';

interface SidebarProps {
    activeTool: string;
    onToolSelect: (tool: string) => void;
}

const tools = [
    { id: 'select', icon: MousePointer2, label: 'Select' },
    { id: 'templates', icon: LayoutTemplate, label: 'Templates' },
    { id: 'text', icon: Type, label: 'Text' },
    { id: 'photos', icon: Image, label: 'Photos' },
    { id: 'shapes', icon: Shapes, label: 'Shapes' },
    { id: 'settings', icon: Settings, label: 'Settings' },
];

export function Sidebar({ activeTool, onToolSelect }: SidebarProps) {
    return (
        <aside className="w-20 bg-card border-r border-border flex flex-col items-center py-4 gap-4 h-full">
            <div className="font-bold text-xl mb-4 text-primary">Kittl</div>
            {tools.map((tool) => (
                <button
                    key={tool.id}
                    onClick={() => onToolSelect(tool.id)}
                    className={cn(
                        "flex flex-col items-center justify-center w-16 h-16 rounded-xl transition-colors hover:bg-accent hover:text-accent-foreground",
                        activeTool === tool.id ? "bg-primary text-primary-foreground hover:bg-primary/90" : "text-muted-foreground"
                    )}
                >
                    <tool.icon className="w-6 h-6 mb-1" />
                    <span className="text-[10px] font-medium">{tool.label}</span>
                </button>
            ))}
        </aside>
    );
}

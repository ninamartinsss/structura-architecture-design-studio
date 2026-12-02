import type { ReactNode } from 'react';
import '@xyflow/react/dist/style.css';
import './style.css';
export const metadata={title:'STRUCTURA | Architecture Design Studio',description:'Local-first architecture workspace'};
export default function Layout({children}:{children:ReactNode}){return <html lang="en"><body>{children}</body></html>;}

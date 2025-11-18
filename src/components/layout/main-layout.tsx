'use client';

import React from 'react';
import { Sidebar, SidebarInset } from '@/components/ui/sidebar';
import SidebarContent from '@/components/layout/sidebar-content';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Sidebar>
        <SidebarContent />
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </>
  );
}

import React from 'react';
import { SimConfig } from '../types';
import { ArraySearchEngine } from './ArraySearchEngine';
import { ListEngine } from './ListEngine';
import { StackExprEngine } from './StackExprEngine';
import { QueueEngine } from './QueueEngine';
import { HashEngine } from './HashEngine';
import { TreeEngine } from './TreeEngine';
import { HeapSortEngine } from './HeapSortEngine';
import { SortingEngine } from './SortingEngine';
import { GraphEngine } from './GraphEngine';

export const SimRouter: React.FC<{ config: SimConfig }> = ({ config }) => {
  switch (config.engine) {
    case 'array-search':
      return <ArraySearchEngine defaultMode={config.defaultMode} defaultInput={config.defaultInput} />;
    case 'linked-list':
      return <ListEngine defaultMode={config.defaultMode} defaultInput={config.defaultInput} />;
    case 'stack-expr':
      return <StackExprEngine defaultMode={config.defaultMode} defaultInput={config.defaultInput} />;
    case 'queue':
      return <QueueEngine defaultMode={config.defaultMode} defaultInput={config.defaultInput} />;
    case 'hash':
      return <HashEngine defaultMode={config.defaultMode} defaultInput={config.defaultInput} />;
    case 'tree':
      return <TreeEngine defaultMode={config.defaultMode} defaultInput={config.defaultInput} />;
    case 'heap-sort':
      return <HeapSortEngine defaultMode={config.defaultMode} defaultInput={config.defaultInput} />;
    case 'sorting':
      return <SortingEngine defaultMode={config.defaultMode} defaultInput={config.defaultInput} />;
    case 'graph':
      return <GraphEngine defaultMode={config.defaultMode} defaultInput={config.defaultInput} />;
    default:
      return null;
  }
};

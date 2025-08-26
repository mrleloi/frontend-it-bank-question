// src/infrastructure/store/slices/contentSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ContentNode } from '../../../core/domain/entities/ContentNode';
import { ContentLevel } from '../../../core/domain/value-objects';

interface ContentState {
  contentTree: ContentNode[];
  topics: ContentNode[];
  selectedNode: ContentNode | null;
  expandedNodes: Set<string>;
  searchResults: ContentNode[];
  searchQuery: string;
  loading: boolean;
  error: string | null;
  lastFetched: number | null;
}

const initialState: ContentState = {
  contentTree: [],
  topics: [],
  selectedNode: null,
  expandedNodes: new Set(),
  searchResults: [],
  searchQuery: '',
  loading: false,
  error: null,
  lastFetched: null,
};

const contentSlice = createSlice({
  name: 'content',
  initialState,
  reducers: {
    setContentTree: (state, action: PayloadAction<ContentNode[]>) => {
      state.contentTree = action.payload;
      state.topics = action.payload.filter(node => node.level === ContentLevel.TOPIC);
      state.lastFetched = Date.now();
    },
    setSelectedNode: (state, action: PayloadAction<ContentNode | null>) => {
      state.selectedNode = action.payload;
    },
    toggleNodeExpansion: (state, action: PayloadAction<string>) => {
      const nodeId = action.payload;
      const newSet = new Set(state.expandedNodes);
      if (newSet.has(nodeId)) {
        newSet.delete(nodeId);
      } else {
        newSet.add(nodeId);
      }
      state.expandedNodes = newSet;
    },
    setExpandedNodes: (state, action: PayloadAction<string[]>) => {
      state.expandedNodes = new Set(action.payload);
    },
    setSearchResults: (state, action: PayloadAction<ContentNode[]>) => {
      state.searchResults = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      if (!action.payload.trim()) {
        state.searchResults = [];
      }
    },
    addContentNode: (state, action: PayloadAction<ContentNode>) => {
      state.contentTree.push(action.payload);
      if (action.payload.level === ContentLevel.TOPIC) {
        state.topics.push(action.payload);
      }
    },
    updateContentNode: (state, action: PayloadAction<ContentNode>) => {
      const index = state.contentTree.findIndex(node => node.id === action.payload.id);
      if (index >= 0) {
        state.contentTree[index] = action.payload;
      }

      if (action.payload.level === ContentLevel.TOPIC) {
        const topicIndex = state.topics.findIndex(topic => topic.id === action.payload.id);
        if (topicIndex >= 0) {
          state.topics[topicIndex] = action.payload;
        }
      }
    },
    removeContentNode: (state, action: PayloadAction<string>) => {
      const nodeId = action.payload;
      state.contentTree = state.contentTree.filter(node => node.id !== nodeId);
      state.topics = state.topics.filter(topic => topic.id !== nodeId);

      if (state.selectedNode?.id === nodeId) {
        state.selectedNode = null;
      }

      state.expandedNodes.delete(nodeId);
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearSearch: (state) => {
      state.searchQuery = '';
      state.searchResults = [];
    },
    resetContentState: (state) => {
      return { ...initialState };
    },
  },
});

export const {
  setContentTree,
  setSelectedNode,
  toggleNodeExpansion,
  setExpandedNodes,
  setSearchResults,
  setSearchQuery,
  addContentNode,
  updateContentNode,
  removeContentNode,
  setLoading,
  setError,
  clearError,
  clearSearch,
  resetContentState,
} = contentSlice.actions;

export default contentSlice.reducer;
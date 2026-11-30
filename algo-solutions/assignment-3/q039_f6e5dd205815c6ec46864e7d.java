class MinHeap {
    private ArrayList<Integer> heap;

    public MinHeap() {
        heap = new ArrayList<>();
    }

    public void insert(int val) {
        heap.add(val);
        int idx = heap.size() - 1;
        while (idx > 0) {
            int parent = (idx - 1) / 2;
            if (heap.get(idx) < heap.get(parent)) {
                int tmp = heap.get(idx);
                heap.set(idx, heap.get(parent));
                heap.set(parent, tmp);
                idx = parent;
            } else {
                break;
            }
        }
    }

    public int extractMin() {
        if (heap.isEmpty()) return -1;
        int min = heap.get(0);
        int last = heap.remove(heap.size() - 1);
        if (!heap.isEmpty()) {
            heap.set(0, last);
            int idx = 0;
            int n = heap.size();
            while (true) {
                int left = 2 * idx + 1;
                int right = 2 * idx + 2;
                int smallest = idx;
                if (left < n && heap.get(left) < heap.get(smallest)) {
                    smallest = left;
                }
                if (right < n && heap.get(right) < heap.get(smallest)) {
                    smallest = right;
                }
                if (smallest != idx) {
                    int tmp = heap.get(idx);
                    heap.set(idx, heap.get(smallest));
                    heap.set(smallest, tmp);
                    idx = smallest;
                } else {
                    break;
                }
            }
        }
        return min;
    }

    public int getMin() {
        return heap.isEmpty() ? -1 : heap.get(0);
    }
}

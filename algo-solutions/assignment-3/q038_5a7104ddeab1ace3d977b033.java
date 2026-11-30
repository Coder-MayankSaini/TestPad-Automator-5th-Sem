class MaxHeap {
    private ArrayList<Integer> heap;

    public MaxHeap() {
        heap = new ArrayList<>();
    }

    public void insert(int val) {
        heap.add(val);
        int idx = heap.size() - 1;
        while (idx > 0) {
            int parent = (idx - 1) / 2;
            if (heap.get(idx) > heap.get(parent)) {
                int tmp = heap.get(idx);
                heap.set(idx, heap.get(parent));
                heap.set(parent, tmp);
                idx = parent;
            } else {
                break;
            }
        }
    }

    public int extractMax() {
        if (heap.isEmpty()) return -1;
        int max = heap.get(0);
        int last = heap.remove(heap.size() - 1);
        if (!heap.isEmpty()) {
            heap.set(0, last);
            int idx = 0;
            int n = heap.size();
            while (true) {
                int left = 2 * idx + 1;
                int right = 2 * idx + 2;
                int largest = idx;
                if (left < n && heap.get(left) > heap.get(largest)) {
                    largest = left;
                }
                if (right < n && heap.get(right) > heap.get(largest)) {
                    largest = right;
                }
                if (largest != idx) {
                    int tmp = heap.get(idx);
                    heap.set(idx, heap.get(largest));
                    heap.set(largest, tmp);
                    idx = largest;
                } else {
                    break;
                }
            }
        }
        return max;
    }

    public int getMax() {
        return heap.isEmpty() ? -1 : heap.get(0);
    }
}

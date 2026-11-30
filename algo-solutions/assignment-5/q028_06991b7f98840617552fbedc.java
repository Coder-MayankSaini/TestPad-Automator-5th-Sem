class Solution {
    public long minWaitingTime(int[] service) {
        Arrays.sort(service);
        long wait = 0, prefix = 0;
        for (int i = 0; i < service.length - 1; i++) {
            prefix += service[i];
            wait += prefix;
        }
        return wait;
    }
}

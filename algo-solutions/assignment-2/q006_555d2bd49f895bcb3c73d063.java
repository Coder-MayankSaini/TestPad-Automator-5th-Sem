class Solution {
    public int evaluatePrefix(String exp) {
        java.util.Deque<Integer> stack = new java.util.ArrayDeque<>();
        for (int i = exp.length() - 1; i >= 0; i--) {
            char c = exp.charAt(i);
            if (Character.isDigit(c)) {
                stack.push(c - '0');
            } else {
                int a = stack.pop();
                int b = stack.pop();
                switch (c) {
                    case '+': stack.push(a + b); break;
                    case '-': stack.push(a - b); break;
                    case '*': stack.push(a * b); break;
                    case '/': stack.push(a / b); break;
                    case '^': stack.push((int) Math.pow(a, b)); break;
                }
            }
        }
        return stack.pop();
    }
}

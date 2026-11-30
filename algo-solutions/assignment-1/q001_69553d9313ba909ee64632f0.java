class SyntaxChecker {

    /*
     * You are given a string containing brackets and other characters.
     * Your task is to check whether the brackets are balanced.
     *
     * Rules:
     * 1. '(' must be closed by ')'
     * 2. '{' must be closed by '}'
     * 3. '[' must be closed by ']'
     * 4. Brackets must be closed in correct order
     * 5. Ignore all non-bracket characters
     *
     * Return true if balanced, otherwise return false.
     */
    public boolean checkSyntax(String code) {
        if (code == null) return true;
        Deque<Character> stack = new ArrayDeque<>();
        for (int i = 0; i < code.length(); i++) {
            char ch = code.charAt(i);
            if (ch == '(' || ch == '{' || ch == '[') {
                stack.push(ch);
            } else if (ch == ')' || ch == '}' || ch == ']') {
                if (stack.isEmpty()) return false;
                char open = stack.pop();
                if ((ch == ')' && open != '(') ||
                    (ch == '}' && open != '{') ||
                    (ch == ']' && open != '[')) {
                    return false;
                }
            }
        }
        return stack.isEmpty();
    }
}

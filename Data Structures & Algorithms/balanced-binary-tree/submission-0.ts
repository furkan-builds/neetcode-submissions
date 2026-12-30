/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {boolean}
     */
    isBalanced(root: TreeNode | null): boolean {
        const determineBalance = (root: TreeNode | null): [boolean, number] => {
            if (!root) return [true, 0];

            const leftSubTree = determineBalance(root.left);
            const rightSubTree = determineBalance(root.right);

            const isBalanced =
                leftSubTree[0] &&
                rightSubTree[0] &&
                Math.abs(leftSubTree[1] - rightSubTree[1]) <= 1;

            return [isBalanced, 1 + Math.max(leftSubTree[1], rightSubTree[1])];
        };

        return determineBalance(root)[0];
    }
}

class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        HashMap<String, List<String>> map = new HashMap<>();
        for(int i = 0; i < strs.length; i++){
            int[] count = new int[26];
            String str = strs[i];
            for(char c: str.toCharArray())
                count[c - 'a']++;

            String key = Arrays.toString(count);    //we use counts String version as a key
            map.putIfAbsent(key, new ArrayList());
            map.get(key).add(str);
        }

        return new ArrayList<>(map.values());    
    }
}

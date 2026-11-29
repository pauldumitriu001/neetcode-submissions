class Solution {
    public boolean isAnagram(String s, String t) {
        if(s.length() != t.length())
            return false;
        HashMap<Character, MutatableInt> mapS = new HashMap<Character, MutatableInt>();
        HashMap<Character, MutatableInt> mapT = new HashMap<Character, MutatableInt>();

        for(int i = 0; i < s.length(); i++){
            Character c = new Character(s.charAt(i));
            if(mapS.get(c) == null) {   //element is not in the map yet
                mapS.put(c, new MutatableInt());                                           
                continue;
            }
            mapS.get(c).increment();
        }

        for(int i = 0; i < s.length(); i++){
            Character c = new Character(t.charAt(i));
            if(mapT.get(c) == null) {   //element is not in the map yet
                mapT.put(c, new MutatableInt());                                           
                continue;
            }
            mapT.get(c).increment();
        }

        Iterator<Character> itr = mapS.keySet().iterator();
        while (itr.hasNext()) {
            Character letter = itr.next();
            
            // Ensure both maps contain the character
            if (!mapS.containsKey(letter) || !mapT.containsKey(letter)) {
                return false;
            }
            
            int valS = mapS.get(letter).getVal();
            int valT = mapT.get(letter).getVal();
            
            System.out.println("S: " + valS);
            System.out.println("T: " + valT);
            
            if (valS != valT) {
                return false;
            }
        }

        return true;
    }

    private class MutatableInt{
        private int val;
        MutatableInt(){
            this.val = 1;
        }

        int getVal(){
            return this.val;
        }

        void increment(){
            this.val++;
        }
    }
}

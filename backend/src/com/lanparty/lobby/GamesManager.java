package com.lanparty.lobby;

import java.util.concurrent.ConcurrentHashMap;

public class GamesManager {
    private String leading_game = null;
    private String return_string = null;
    private static boolean to_start = false;

    int max = 0;

    private static ConcurrentHashMap<String, Integer> votes = new ConcurrentHashMap<>();

    public String leadingVoteCalculator(String oldVote, String newVote) {

        // System.out.println("GamesManager vote -- " + oldVote + "->" + newVote);

        if (oldVote == null) {

            int vote_New = votes.getOrDefault(newVote, 0);
            votes.put(newVote, vote_New + 1);

        }

        if (oldVote != null) {

            int vote_old = votes.getOrDefault(oldVote, 1);
            int vote_new = votes.getOrDefault(newVote, 0);
            votes.put(oldVote, vote_old - 1);
            votes.put(newVote, vote_new + 1);

        }

        leading_game = null;
        return_string = null;
        max = 0;

        for (String item : votes.keySet()) {
            System.out.println(item + " -> " + votes.get(item));
            if (max < votes.get(item)) {

                max = votes.get(item);
                leading_game = item;

            }

        }

        System.out.println("GamesManager winning game -- " + leading_game + "->" + max);
        return_string = "Winning Game: " + leading_game + " with " + max + " votes";

        if (max >= 2) {
            to_start = true;
            System.out.println("hey"+to_start);
            return return_string;
        } else {
            to_start = false;
            return "A game needs at least 2 votes to start.";
        }

    }

    public boolean isGameAvailable() {

        return to_start;

    }



}

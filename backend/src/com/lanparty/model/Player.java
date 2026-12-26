package com.lanparty.model;

public class Player {

    private String name;
    private String avatar;
    private Integer playerID;
    private boolean vote = false;
    private String voted_game = null;
    private boolean ready = false;

    public Player(Integer ID, String nameAvatar) {
        String[] NaAv = nameAvatar.split("\\|", 2);
        name = NaAv[0];
        if (NaAv.length > 1) {
            avatar = NaAv[1];
        } else {
            avatar = "🦊";
        }
        playerID = ID;
    }

    public String getPlayerName() {

        return name;
    }

    public Integer getPlayerID() {

        return playerID;
    }

    public String getVotedGame() {

        return voted_game;

    }

    public boolean getIsVoted() {

        return vote;
    }

    public boolean checkReadyStatus() {

        return ready;

    }

    public void removeVote() {
        vote = false;
        voted_game = null;
    }


    public void setVote(String game_Name) {
        vote = true;
        voted_game = game_Name;

    }

    public void setStatus(boolean status) {

        if (status) {
            ready = true;
        }

        else {
            ready = false;
        }


    }

    @Override
    public String toString() {
        return (name + "|" + avatar);
    }

}
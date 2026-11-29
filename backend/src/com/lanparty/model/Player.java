package com.lanparty.model;


public class Player {

    private String name;
    private int level;
    private Integer playerID;


    public Player(Integer ID, String s, int l) {
        playerID = ID;
        name = s;
        level = l;
    }

    public String getPlayerName() {

        return name;
    }

    public Integer getPlayerID() {

        return playerID;
    }

    public int getPlayerLevel() {

        return level;
    }

    @Override
    public String toString() {
        return (name + " (Level " + level + ")");
    }

}
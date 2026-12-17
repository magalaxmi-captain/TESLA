using UnityEngine;

public class WantedManager : MonoBehaviour
{
    public static WantedManager Instance;
    [Range(0, 5)] public int wantedStars = 0;
    public float evadeSecondsToClear = 10f;
    public float evadeTimer = 0f;
    public GameObject policeCarPrefab;
    public GameObject swatVanPrefab;
    public GameObject policeHeliPrefab;

    void Awake() => Instance = this;

    public void AddWantedStar()
    {
        wantedStars = Mathf.Clamp(wantedStars + 1, 0, 5);
        evadeTimer = 0f;
        SpawnUnitsForStar(wantedStars);
    }

    public void ClearWanted()
    {
        wantedStars = 0;
        evadeTimer = 0f;
    }

    void SpawnUnitsForStar(int stars)
    {
        if (stars == 1 && policeCarPrefab) Instantiate(policeCarPrefab);
        else if (stars == 2 && policeCarPrefab) { Instantiate(policeCarPrefab); Instantiate(policeCarPrefab); }
        else if (stars == 3 && swatVanPrefab) Instantiate(swatVanPrefab);
        else if (stars >= 4 && policeHeliPrefab) Instantiate(policeHeliPrefab);
    }
}

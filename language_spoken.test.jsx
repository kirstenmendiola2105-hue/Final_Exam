import {
  countryExtractor,
  countryListLookup,
} from "./language_spoken.tsx";   // 👈 import goes here

describe("countryExtractor()", () => {
  it("converts array of country data objects to array of countries", () => {
    const inputObject = [
      { name: "Argentina", capital: "Buenos Aires" },
      { name: "Belize", capital: "Belmopan" },
      { name: "Bolivia", capital: "Sucre" }
    ];

    const actualValue = countryExtractor(inputObject);

    expect(actualValue[0]).toEqual("Argentina");
    expect(actualValue).toContain("Belize");
    expect(actualValue[2] === "Bolivia").toBe(true);
    expect(actualValue[3]).toBeUndefined();
  });
});

describe("countryListLookup()", () => {
  it("returns list of countries for a given language (async)", async () => {
    const mockCallback = jest.fn();

    await countryListLookup("english", mockCallback);

    expect(mockCallback).toHaveBeenCalled();

    const callbackArg = mockCallback.mock.calls[0][0];

    expect(Array.isArray(callbackArg)).toBe(true);
  });
});

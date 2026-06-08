/**
 * @param {T[]} array - an array of elements of type T
 * @returns {T} the first element of the array
 *
 * @example
 * getFirst([1,2,3]); // 1
 * @example
 * getFirst(["a", "b", "c"]); // "a"
 * @example
 * getFirst([true,false,true]); // true
 */
// let firstNumbers = [1, 2, 3];
// let firstLetters = ["a", "b", "c"];
// let firstBoolean = [true, false, true];

//array is already the name of a list(array)

export function getFirst(array) {
  // TODO
  return array[0];
}
/**
 * @param {T[]} array - an array of elements of type T
 * @returns {T} the last element of the array
 *
 * @example
 * getLast([1,2,3]); // 3
 * @example
 * getLast(["a", "b", "c"]); // "c"
 * @example
 * getLast([true,false,true]); // true
 */
export function getLast(array) {
  // TODO
  return array[array.length - 1];
}

/**
 * @param {T[]} array - an array of elements of type T
 * @returns {T[]} an array containing the first and last elements of the given array
 * @returns {T[]} an empty array if the input is empty
 * @returns {T[]} the same array if the input only contains one element
 *
 * @example
 * getFirstLast([1,2,3]); // [1,3]
 * @example
 * getFirstLast([]); // []
 * @example
 * getFirstLast([42]); // [42]
 */
export function getFirstLast(array) {
  // TODO

  if (array.length === 0) return [];
  if (array.length === 1) return array;
  return array[(0, 1)];
}

/**
 * @param {string} str1 - the first string
 * @param {string} str2 - the second string
 * @returns {boolean} whether the first letters of both strings are the same
 * @returns {boolean} false if either string is empty
 *
 * @example
 * sharesFirstLetter("apple", "apricot"); // true
 * @example
 * sharesFirstLetter("banana", "berry"); // true
 * @example
 * sharesFirstLetter("cat", "dog"); // false
 */
export function sharesFirstLetter(str1, str2) {
  // TODO

  if (str1[0] === 0 && str2[0] === 0) {
    return true;
  } else {
    return false;
  }
}

/**
 * @param {number[]} numbers - an array of numbers
 * @returns {number[]} a new array with each number multiplied by 5
 *
 * @example
 * quintuple([1,2,3]); // [5,10,15]
 * @example
 * quintuple([0,4]); // [0,20]
 * @example
 * quintuple([]); // []
 */
export function quintuple(numbers) {
  // TODO
  let result = [];
  for (let num of numbers) {
    result.push((num *= 5));
  }
  return result;
}

/**
 * There is a general rule for making nouns plural in English:
 * Add "s" to the end of the word, unless the word already ends with "s",
 * in which case add "es" instead.
 *
 * Hint: Look up `endsWith` on MDN!
//  * determines whether a string ends with the characters of this string, returning true or false as appropriate
 *
 * @param {string[]} - an array of singular nouns
 * @returns {string[]} an array of the plural forms of those nouns
 *
 * @example
 * pluralize(["cat", "dog"]); // ["cats", "dogs"]
 * @example
 * pluralize(["bus", "glass"]); // ["buses", "glasses"]
 * @example
 * pluralize([]); // []
 */
export function pluralize(words) {
  // TODO
  let pluralNouns = [];
  for (let element of words) {
    if (element.endsWith("s")) {
      pluralNouns.push(element + "es");
    } else {
      pluralNouns.push(element + "s");
    }
  }
  return pluralNouns;
}

/**
 * @param {boolean[]} attendance - an array representing student attendance
 * - true = student is present
 * - false = student is absent
 * @returns {number} the number of students present
 *
 * @example
 * countAttendance([true, false, true]); // 2
 * @example
 * countAttendance([false, false]); // 0
 * @example
 * countAttendance([]); // 0
 */

//for of gives you value
//every element is being printed out on screen
export function countAttendance(attendance) {
  // TODO
  let number = 0;
  for (let element of attendance) {
    if (element) {
      number += 1;
    }
  }
  return number;
}

/**
 * @param {string[]} sentence - an array of words
 * @returns {string} the first longest word in the sentence
 * @returns {null} null if the sentence is empty
 *
 * @example
 * getLongestWord(["sphinx", "of", "black", "quartz"]); // "sphinx"
 * @example
 * getLongestWord([]); // null
 * @example
 * getLongestWord(["a", "ab", "abc"]); // "abc"
 */
export function getLongestWord(sentence) {
  // TODO
  if (sentence.length === 0) return null;
  for (let element of sentence) {
    if (element.length > sentence.length) {
      return element;
    }
    if (element.length >= element);
    {
      return sentence[0];
    }
  }
}

/**
 * @param {string[]} playlist - an array of song titles
 * @param {string} song - the name of a song to find
 * @returns {number} the index of the song in the playlist
 * @returns {number} -1 if the song is not found
 *
 * @example
 * findSong(["Midnight Drive", "Golden Skies", "Neon Dreams"], "Golden Skies"); // 1
 * @example
 * findSong(["Midnight Drive", "Golden Skies", "Neon Dreams"], "Afternoon Drink"); // -1
 * @example
 * findSong([], "Midnight Drive"); // -1
 */
export function findSong(playlist, song) {
  // TODO
  // looking for index, so neede for loop
  // start. stop. step.

  for (let i = 0; i < playlist.length; i++) {
    return i - 1;

    if (playlist[i] === song) {
      return i;
    }
  }
}

/**
 * @param {string[][]} map - a 2D array in which each element is a string that
 *  represents something in the area, such as "tree", "pigeon", "lamp", or "guard"
 * @returns {number[]} the [x,y] coordinates of the "spy"
 * @returns {null} null if the spy is not found
 *
 * @example
 * findSpy([["tree","spy"],["lamp","guard"]]); // [0,1]
 * @example
 * findSpy([["tree","lamp"],["spy","guard"]]); // [1,0]
 * @example
 * findSpy([["tree","lamp"],["pigeon","guard"]]); // null
 */
export function findSpy(map) {
  // TODO
  let spy = 0;
  if (map.length === 0 || spy === 0) return null;

  for (let element of map) {
    if (element.length === 0) return null;

    {
      for (let x = 0; x < map.length; x++)
        for (let y = 0; y < map[x].length; y++) {
          return [x];
        }
    }
  }
}
